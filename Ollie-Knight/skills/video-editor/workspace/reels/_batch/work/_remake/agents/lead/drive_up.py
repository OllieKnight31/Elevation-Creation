"""drive_up.py <file> <folder_id>: upload one file to Drive with your own OAuth creds (folder in REEL_DRIVE_CREDS holding credentials.json and gcp-oauth.keys.json) (multipart resumable, 60 s timeouts).
Fallback for deliver.sh when the google-drive skill's upload.py hangs. Prints the file id and link."""
import json, os, sys, urllib.parse, urllib.request
P = os.environ.get('REEL_DRIVE_CREDS', '')
if not P or not os.path.isdir(os.path.expanduser(P)):
    sys.exit('drive_up.py: set REEL_DRIVE_CREDS to the folder that holds your Google OAuth files (credentials.json and gcp-oauth.keys.json). Drive upload is optional.')
P = os.path.join(os.path.expanduser(P), '')
c = json.load(open(P + 'credentials.json'))
k = json.load(open(P + 'gcp-oauth.keys.json')); k = k.get('installed') or k.get('web') or k
d = urllib.parse.urlencode({'client_id': k['client_id'], 'client_secret': k['client_secret'],
                            'refresh_token': c['refresh_token'], 'grant_type': 'refresh_token'}).encode()
tok = json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token', d, timeout=30))['access_token']
path, folder = sys.argv[1], sys.argv[2]
name = sys.argv[3] if len(sys.argv) > 3 else os.path.basename(path); size = os.path.getsize(path)
meta = json.dumps({'name': name, 'parents': [folder]}).encode()
r = urllib.request.Request('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,webViewLink', meta,
                           {'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json; charset=UTF-8',
                            'X-Upload-Content-Type': ('image/jpeg' if path.endswith('.jpg') else 'video/mp4'), 'X-Upload-Content-Length': str(size)})
loc = urllib.request.urlopen(r, timeout=60).headers['Location']
with open(path, 'rb') as f:
    body = f.read()
r = urllib.request.Request(loc, body, {'Content-Type': ('image/jpeg' if path.endswith('.jpg') else 'video/mp4'), 'Content-Length': str(size)}, method='PUT')
out = json.load(urllib.request.urlopen(r, timeout=900))
print(json.dumps(out))
