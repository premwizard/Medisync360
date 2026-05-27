import sys
import os
import json
import unittest
from unittest.mock import MagicMock, patch
from bson.objectid import ObjectId

# Add the server directory to sys.path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import app

class TestAuthSystemMocked(unittest.TestCase):
    def setUp(self):
        self.app = app.test_client()
        self.mock_db = MagicMock()
        self.mock_users = MagicMock()
        self.mock_db.users = self.mock_users

    @patch('routes.auth_routes.get_db')
    def test_01_successful_registration(self, mock_get_db):
        mock_get_db.return_value = self.mock_db
        self.mock_users.find_one.return_value = None
        
        print("\n--- Simulating Successful Registration ---")
        response = self.app.post('/api/auth/register', 
                                 data=json.dumps({
                                     "name": "Test User",
                                     "email": "test@example.com",
                                     "password": "password123",
                                     "role": "doctor"
                                 }),
                                 content_type='application/json')
        print(f"Status: {response.status_code}")
        print(f"Body: {response.get_data(as_text=True)}")
        self.assertEqual(response.status_code, 201)
        self.assertIn("registered successfully", response.get_data(as_text=True))
        self.assertTrue(self.mock_users.insert_one.called)

    @patch('routes.auth_routes.get_db')
    def test_02_duplicate_email(self, mock_get_db):
        mock_get_db.return_value = self.mock_db
        self.mock_users.find_one.return_value = {"email": "test@example.com"}
        
        print("\n--- Simulating Duplicate Email ---")
        response = self.app.post('/api/auth/register', 
                                 data=json.dumps({
                                     "name": "Duplicate User",
                                     "email": "test@example.com",
                                     "password": "password123"
                                 }),
                                 content_type='application/json')
        print(f"Status: {response.status_code}")
        print(f"Body: {response.get_data(as_text=True)}")
        self.assertEqual(response.status_code, 400)
        self.assertIn("User already exists", response.get_data(as_text=True))

    @patch('routes.auth_routes.get_db')
    def test_03_missing_fields(self, mock_get_db):
        mock_get_db.return_value = self.mock_db
        
        print("\n--- Simulating Missing Fields ---")
        response = self.app.post('/api/auth/register', 
                                 data=json.dumps({
                                     "email": "test@example.com",
                                     "password": "password123"
                                 }),
                                 content_type='application/json')
        print(f"Status: {response.status_code}")
        print(f"Body: {response.get_data(as_text=True)}")
        self.assertEqual(response.status_code, 400)
        self.assertIn("Name is required", response.get_data(as_text=True))

    @patch('routes.auth_routes.get_db')
    def test_04_successful_login(self, mock_get_db):
        mock_get_db.return_value = self.mock_db
        from werkzeug.security import generate_password_hash
        hashed = generate_password_hash("password123")
        self.mock_users.find_one.return_value = {
            "_id": ObjectId(),
            "email": "test@example.com",
            "password": hashed,
            "role": "doctor",
            "name": "Test User"
        }
        
        print("\n--- Simulating Successful Login ---")
        response = self.app.post('/api/auth/login', 
                                 data=json.dumps({
                                     "email": "test@example.com",
                                     "password": "password123"
                                 }),
                                 content_type='application/json')
        print(f"Status: {response.status_code}")
        print(f"Body: {response.get_data(as_text=True)}")
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.get_data(as_text=True))
        self.assertIn("access_token", data)

    @patch('routes.auth_routes.get_db')
    def test_05_wrong_password(self, mock_get_db):
        mock_get_db.return_value = self.mock_db
        from werkzeug.security import generate_password_hash
        hashed = generate_password_hash("password123")
        self.mock_users.find_one.return_value = {
            "email": "test@example.com",
            "password": hashed
        }
        
        print("\n--- Simulating Wrong Password ---")
        response = self.app.post('/api/auth/login', 
                                 data=json.dumps({
                                     "email": "test@example.com",
                                     "password": "wrongpassword"
                                 }),
                                 content_type='application/json')
        print(f"Status: {response.status_code}")
        print(f"Body: {response.get_data(as_text=True)}")
        self.assertEqual(response.status_code, 401)
        self.assertIn("Invalid email or password", response.get_data(as_text=True))

    @patch('routes.auth_routes.get_db')
    def test_06_invalid_json(self, mock_get_db):
        mock_get_db.return_value = self.mock_db
        print("\n--- Simulating Invalid JSON ---")
        response = self.app.post('/api/auth/register', 
                                 data="not a json",
                                 content_type='application/json')
        print(f"Status: {response.status_code}")
        print(f"Body: {response.get_data(as_text=True)}")
        self.assertEqual(response.status_code, 400)
        self.assertIn("Invalid or missing JSON body", response.get_data(as_text=True))

if __name__ == '__main__':
    unittest.main()
