from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime
from app.database import Base
class LogEntry(Base):
    __tablename__ = "logbook"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False)
    content = Column(Text, nullable=False)
    author = Column(String(50), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
