import logging
import time
from flask import request

logger = logging.getLogger(__name__)

def setup_request_logging(app):
    """Binds request lifecycle hooks to log timing, paths, and methods without logging sensitive bodies."""
    
    @app.before_request
    def start_timer():
        request.start_time = time.time()
        
    @app.after_request
    def log_request(response):
        if getattr(request, 'start_time', None):
            duration = (time.time() - request.start_time) * 1000
            
            # Log format: METHOD PATH - STATUS_CODE - DURATION ms - RemoteAddr
            logger.info(
                f"{request.method} {request.path} - "
                f"Status: {response.status_code} - "
                f"Time: {duration:.2f}ms - "
                f"IP: {request.remote_addr}"
            )
            
            # Additional security headers based on MD specification
            response.headers['X-Content-Type-Options'] = 'nosniff'
            response.headers['X-Frame-Options'] = 'DENY'
            response.headers['X-XSS-Protection'] = '1; mode=block'
            response.headers['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains'

        return response
