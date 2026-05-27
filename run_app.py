#!/usr/bin/env python
"""
Start Flask with no-reload mode to avoid watchdog interference
"""
import os
import sys

os.chdir('d:\\Antigravity\\server')
sys.path.insert(0, 'd:\\Antigravity\\server')

from app import app

if __name__ == '__main__':
    print("Starting Flask app on http://127.0.0.1:5000")
    print("Press Ctrl+C to stop")
    app.run(debug=True, use_reloader=False, port=5000)
