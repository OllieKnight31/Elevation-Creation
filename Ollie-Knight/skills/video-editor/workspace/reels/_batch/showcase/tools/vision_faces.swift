// vision_faces <image>: Apple Vision face boxes (front and profile) as JSON [[x,y,w,h],...] in image pixels, top-left origin.
// For people whose face is not found, upper body boxes give the head region (top 45 %).
// Used by face_blur.py next to OpenCV YuNet, because YuNet misses side-on faces in hero photos and video posters.
import Foundation
import Vision
import AppKit
let path = CommandLine.arguments[1]
guard let img = NSImage(contentsOfFile: path), let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { print("[]"); exit(1) }
let W = Double(cg.width), H = Double(cg.height)
let req = VNDetectFaceRectanglesRequest()
try? VNImageRequestHandler(cgImage: cg, options: [:]).perform([req])
var out: [[Int]] = []
for f in req.results ?? [] where f.confidence > 0.5 {
  let b = f.boundingBox
  out.append([Int(b.minX * W), Int((1 - b.maxY) * H), Int(b.width * W), Int(b.height * H)])
}
// people whose face was not found (side on, turned away): Vision human boxes, the head is taken as the top third of an upper body box
do {
  let hr = VNDetectHumanRectanglesRequest(); hr.upperBodyOnly = true
  try? VNImageRequestHandler(cgImage: cg, options: [:]).perform([hr])
  for h in hr.results ?? [] where h.confidence > 0.5 {
    let b = h.boundingBox
    let r = [Int(b.minX * W), Int((1 - b.maxY) * H), Int(b.width * W), Int(b.height * H * 0.45)]
    let hit = out.contains { o in o[0] < r[0] + r[2] && r[0] < o[0] + o[2] && o[1] < r[1] + r[3] && r[1] < o[1] + o[3] }
    if !hit { out.append(r) }
  }
}
print(String(data: try! JSONSerialization.data(withJSONObject: out), encoding: .utf8)!)
