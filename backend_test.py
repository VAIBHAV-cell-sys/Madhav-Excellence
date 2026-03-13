#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime

class EdTechAPITester:
    def __init__(self, base_url="https://madhav-excellence.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def test_api_root(self):
        """Test API root endpoint"""
        try:
            response = requests.get(f"{self.base_url}/api/", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                details += f", Response: {response.json()}"
            self.log_test("API Root Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("API Root Endpoint", False, str(e))
            return False

    def test_demo_booking_creation(self):
        """Test demo booking creation"""
        test_booking = {
            "studentName": "Test Student",
            "grade": "Grade 8",
            "curriculum": "CBSE",
            "subject": "Mathematics",
            "parentName": "Test Parent",
            "phone": "+91 9876543210",
            "email": "test@example.com"
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/api/demo-bookings",
                json=test_booking,
                headers={'Content-Type': 'application/json'},
                timeout=15
            )
            
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                if data.get('success') and data.get('bookingId'):
                    details += f", Booking ID: {data['bookingId']}"
                    self.booking_id = data['bookingId']  # Store for later tests
                else:
                    success = False
                    details += f", Invalid response: {data}"
            else:
                details += f", Error: {response.text}"
            
            self.log_test("Demo Booking Creation", success, details)
            return success
            
        except Exception as e:
            self.log_test("Demo Booking Creation", False, str(e))
            return False

    def test_demo_booking_validation(self):
        """Test demo booking validation with missing fields"""
        incomplete_booking = {
            "studentName": "Test Student",
            # Missing required fields
        }
        
        try:
            response = requests.post(
                f"{self.base_url}/api/demo-bookings",
                json=incomplete_booking,
                headers={'Content-Type': 'application/json'},
                timeout=10
            )
            
            # Should return 422 for validation error
            success = response.status_code == 422
            details = f"Status: {response.status_code}"
            
            if not success:
                details += f", Expected 422 validation error, got: {response.text}"
            
            self.log_test("Demo Booking Validation", success, details)
            return success
            
        except Exception as e:
            self.log_test("Demo Booking Validation", False, str(e))
            return False

    def test_get_demo_bookings(self):
        """Test retrieving demo bookings"""
        try:
            response = requests.get(f"{self.base_url}/api/demo-bookings", timeout=10)
            
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                data = response.json()
                if data.get('success') and 'bookings' in data:
                    details += f", Found {data.get('count', 0)} bookings"
                else:
                    success = False
                    details += f", Invalid response format: {data}"
            else:
                details += f", Error: {response.text}"
            
            self.log_test("Get Demo Bookings", success, details)
            return success
            
        except Exception as e:
            self.log_test("Get Demo Bookings", False, str(e))
            return False

    def test_status_endpoint(self):
        """Test status endpoint"""
        try:
            # Test GET status
            response = requests.get(f"{self.base_url}/api/status", timeout=10)
            success = response.status_code == 200
            details = f"GET Status: {response.status_code}"
            
            if success:
                # Test POST status
                test_status = {"client_name": "test_client"}
                response = requests.post(
                    f"{self.base_url}/api/status",
                    json=test_status,
                    headers={'Content-Type': 'application/json'},
                    timeout=10
                )
                success = response.status_code == 200
                details += f", POST Status: {response.status_code}"
            
            self.log_test("Status Endpoints", success, details)
            return success
            
        except Exception as e:
            self.log_test("Status Endpoints", False, str(e))
            return False

    def run_all_tests(self):
        """Run all backend API tests"""
        print("🚀 Starting EdTech Backend API Tests...")
        print(f"📍 Testing against: {self.base_url}")
        print("=" * 60)
        
        # Run tests in order
        self.test_api_root()
        self.test_demo_booking_creation()
        self.test_demo_booking_validation()
        self.test_get_demo_bookings()
        self.test_status_endpoint()
        
        # Print summary
        print("\n" + "=" * 60)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All backend tests passed!")
            return True
        else:
            print("⚠️  Some backend tests failed!")
            return False

def main():
    tester = EdTechAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())