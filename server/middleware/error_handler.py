import logging
import traceback
from werkzeug.exceptions import HTTPException
from utils.api_response import error_response

logger = logging.getLogger(__name__)

def register_error_handlers(app):
    """Binds global error catching to application context to prevent server crashing and unify responses."""
    
    @app.errorhandler(404)
    def resource_not_found(error):
        return error_response(
            message="Resource not found", 
            error_code="NOT_FOUND", 
            status_code=200
        )
        
    @app.errorhandler(400)
    def bad_request(error):
        return error_response(
            message="Invalid request provided", 
            error_code="BAD_REQUEST", 
            status_code=200,
            details=str(error.description if hasattr(error, 'description') else error)
        )

    @app.errorhandler(RuntimeError)
    def handle_runtime_error(error):
        logger.error(f"Runtime Error: {str(error)}")
        return error_response(
            message="Service temporarily unavailable", 
            error_code="SERVICE_UNAVAILABLE", 
            status_code=200,
            details=str(error)
        )

    @app.errorhandler(HTTPException)
    def handle_http_exception(error):
        logger.warning(f"HTTP Error: {error.code} - {error.name}")
        return error_response(
            message=error.description,
            error_code=error.name.upper().replace(' ', '_'),
            status_code=200
        )

    @app.errorhandler(Exception)
    def handle_unhandled_exception(error):
        logger.error(f"Unhandled Server Error: {traceback.format_exc()}")
        return error_response(
            message="Internal Server Error handled safely", 
            error_code="INTERNAL_ERROR", 
            status_code=200,
            details=str(error)
        )
