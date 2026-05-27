import json
import urllib.request

url = 'http://127.0.0.1:5000/api/auth/register'
payload = {"name": "Test User", "email": "test@example.com", "password": "pass123"}

data = json.dumps(payload).encode('utf-8')
req = urllib.request.Request(url, data=data, headers={'Content-Type':'application/json'})
try:
    resp = urllib.request.urlopen(req, timeout=10)
    print('STATUS', resp.getcode())
    print(resp.read().decode())
except Exception as e:
    print('ERROR', e)
