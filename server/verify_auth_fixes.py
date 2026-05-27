import sys
import os
import json
import unittest

# Add the server directory to sys.path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import app
from models import get_db

class TestAuthSystem(unittest.TestCase):
    def setUp(self):
        self.app = app.test_client()
        self.db = get_db()
        # Clean up test user if exists
        self.db.users.delete_one({"email": "test@example.com"})

    def tearDown(self):
        # Clean up after test
        self.db.users.delete_one({"email": "test@example.com"})

    def test_01_successful_registration(self):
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

    def test_02_duplicate_email(self):
        print("\n--- Simulating Duplicate Email ---")
        # Pre-register
        self.test_01_successful_registration()
        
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

    def test_03_missing_fields(self):
        print("\n--- Simulating Missing Fields ---")
        response = self.app.post('/api/auth/register', 
                                 data=json.dumps({
                                     "email": "test@example.com",
                                     "password": "password123"
                                     # Missing name
                                 }),
                                 content_type='application/json')
        print(f"Status: {response.status_code}")
        print(f"Body: {response.get_data(as_text=True)}")
        self.assertEqual(response.status_code, 400)
        self.assertIn("Name is required", response.get_data(as_text=True))

    def test_04_successful_login(self):
        print("\n--- Simulating Successful Login ---")
        # Setup user
        self.test_01_successful_registration()
        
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
        self.assertEqual(data['user']['email'], "test@example.com")

    def test_05_wrong_password(self):
        print("\n--- Simulating Wrong Password ---")
        # Setup user
        self.test_01_successful_registration()
        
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

    def test_06_invalid_json(self):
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
