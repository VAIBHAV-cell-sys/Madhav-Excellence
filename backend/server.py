from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class DemoBookingCreate(BaseModel):
    studentName: str
    grade: str
    curriculum: str
    subject: str
    parentName: str
    phone: str
    email: EmailStr

class DemoBooking(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    studentName: str
    grade: str
    curriculum: str
    subject: str
    parentName: str
    phone: str
    email: str
    status: str = "pending"
    createdAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# Email sending function
async def send_demo_booking_email(booking: DemoBooking):
    """Send email notification for new demo booking"""
    try:
        gmail_user = os.environ.get('GMAIL_USER')
        gmail_app_password = os.environ.get('GMAIL_APP_PASSWORD')
        
        if not gmail_user or not gmail_app_password:
            logger.warning("Gmail credentials not configured. Skipping email notification.")
            return False
        
        # Create message
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f'New Demo Class Booking - {booking.studentName}'
        msg['From'] = gmail_user
        msg['To'] = 'geeksokgeeks@gmail.com'
        
        # HTML email body
        html = f"""
        <html>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
              <h2 style="color: #1e3a8a; border-bottom: 3px solid #f97316; padding-bottom: 10px;">
                🎓 New Demo Class Booking Request
              </h2>
              
              <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #1e3a8a; margin-top: 0;">Student Information</h3>
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 8px; font-weight: bold; width: 40%;">Student Name:</td>
                    <td style="padding: 8px;">{booking.studentName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px; font-weight: bold;">Grade:</td>
                    <td style="padding: 8px;">{booking.grade}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px; font-weight: bold;">Curriculum:</td>
                    <td style="padding: 8px;">{booking.curriculum}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px; font-weight: bold;">Subject:</td>
                    <td style="padding: 8px;">{booking.subject}</td>
                  </tr>
                </table>
              </div>
              
              <div style="background-color: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #1e3a8a; margin-top: 0;">Parent/Guardian Information</h3>
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 8px; font-weight: bold; width: 40%;">Name:</td>
                    <td style="padding: 8px;">{booking.parentName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px; font-weight: bold;">Phone:</td>
                    <td style="padding: 8px;"><a href="tel:{booking.phone}">{booking.phone}</a></td>
                  </tr>
                  <tr>
                    <td style="padding: 8px; font-weight: bold;">Email:</td>
                    <td style="padding: 8px;"><a href="mailto:{booking.email}">{booking.email}</a></td>
                  </tr>
                </table>
              </div>
              
              <div style="background-color: #e7f3ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 0; color: #1e3a8a;">
                  <strong>📅 Booking Time:</strong> {booking.createdAt.strftime('%B %d, %Y at %I:%M %p')}
                </p>
                <p style="margin: 10px 0 0 0; color: #1e3a8a;">
                  <strong>🆔 Booking ID:</strong> {booking.id}
                </p>
              </div>
              
              <div style="background-color: #d4edda; padding: 15px; border-radius: 8px; margin: 20px 0; text-align: center;">
                <p style="margin: 0; color: #155724; font-weight: bold;">
                  ⚡ Action Required: Please contact the parent within 24 hours!
                </p>
              </div>
              
              <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
              
              <p style="color: #666; font-size: 12px; text-align: center;">
                This is an automated notification from Madhav Excellence website.<br>
                © {datetime.now().year} Madhav Excellence - Where Knowledge Meets Excellence
              </p>
            </div>
          </body>
        </html>
        """
        
        part = MIMEText(html, 'html')
        msg.attach(part)
        
        # Send email
        with smtplib.SMTP_SSL('smtp.gmail.com', 465) as smtp_server:
            smtp_server.login(gmail_user, gmail_app_password)
            smtp_server.sendmail(gmail_user, 'geeksokgeeks@gmail.com', msg.as_string())
        
        logger.info(f"Demo booking email sent successfully for {booking.studentName}")
        return True
        
    except Exception as e:
        logger.error(f"Failed to send demo booking email: {str(e)}")
        return False

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

@api_router.post("/demo-bookings")
async def create_demo_booking(booking_data: DemoBookingCreate):
    """Create a new demo booking request and send email notification"""
    try:
        # Create booking object
        booking = DemoBooking(**booking_data.model_dump())
        
        # Convert to dict and serialize datetime to ISO string for MongoDB
        doc = booking.model_dump()
        doc['createdAt'] = doc['createdAt'].isoformat()
        
        # Save to database
        await db.demo_bookings.insert_one(doc)
        
        # Send email notification (non-blocking)
        email_sent = await send_demo_booking_email(booking)
        
        return {
            "success": True,
            "message": "Demo booking request submitted successfully! Our team will contact you within 24 hours.",
            "bookingId": booking.id,
            "timestamp": booking.createdAt,
            "emailSent": email_sent
        }
    except Exception as e:
        logger.error(f"Error creating demo booking: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to create demo booking: {str(e)}")

@api_router.get("/demo-bookings")
async def get_demo_bookings(limit: int = 100):
    """Get all demo bookings (for admin use)"""
    try:
        # Exclude MongoDB's _id field from the query results
        bookings = await db.demo_bookings.find({}, {"_id": 0}).sort("createdAt", -1).to_list(limit)
        
        # Convert ISO string timestamps back to datetime objects
        for booking in bookings:
            if isinstance(booking['createdAt'], str):
                booking['createdAt'] = datetime.fromisoformat(booking['createdAt'])
        
        return {
            "success": True,
            "count": len(bookings),
            "bookings": bookings
        }
    except Exception as e:
        logger.error(f"Error fetching demo bookings: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to fetch demo bookings: {str(e)}")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()