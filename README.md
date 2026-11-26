🐔 Smart Poultry Farm Monitoring with AI Disease Alerts
An AI and IoT based smart farming solution designed to monitor poultry farm conditions in real time and provide early risk alerts using Machine Learning.

📋 Project Overview
This project combines Internet of Things (IoT) sensors, ESP32 microcontroller, Machine Learning algorithms, and a monitoring dashboard to help poultry farmers continuously track environmental conditions and identify potential disease risks before they become serious.

The system collects environmental data such as temperature, humidity, and water/feed levels using sensors connected to an ESP32. The collected data is transmitted over Wi-Fi to a backend server where Machine Learning models analyze the conditions and classify risk levels.

🎯 Objectives
Real-time environmental monitoring
Automated data collection using IoT sensors
AI-based risk prediction and alerts
Continuous monitoring through a dashboard
Improved poultry health management
Low-cost and scalable smart farming solution
🚀 Features
✅ Temperature Monitoring

✅ Humidity Monitoring

✅ Water/Feed Level Monitoring

✅ ESP32 Wi-Fi Connectivity

✅ Real-Time Data Transmission

✅ Sensor Fusion

✅ Random Forest Classification

✅ Support Vector Machine (SVM) Classification

✅ Risk Level Prediction

✅ Alert Generation

✅ Dashboard Visualization

✅ Historical Data Analysis

🏗️ System Architecture
DHT22 Sensor
      │
      ▼
ESP32 Controller
      │
      ▼
Wi-Fi Communication
      │
      ▼
Backend API
      │
      ▼
Database
      │
      ▼
Machine Learning Models
(Random Forest & SVM)
      │
      ▼
Risk Classification
      │
      ▼
Alert System
      │
      ▼
Monitoring Dashboard
🛠 Hardware Components
ESP32 Microcontroller
DHT22 Temperature & Humidity Sensor
Ultrasonic Sensor
Breadboard
Jumper Wires
Wi-Fi Network
Power Supply
💻 Software Stack
Backend
Python
Flask / FastAPI
Machine Learning
Scikit-Learn
Pandas
NumPy
Database
PostgreSQL / Firebase
Frontend
React.js
HTML
CSS
JavaScript
Communication
HTTP REST API
Wi-Fi
📊 Machine Learning Models
Random Forest
Used for risk classification based on environmental sensor data.

Support Vector Machine (SVM)
Used for comparative environmental risk prediction and classification.

🚨 Risk Categories
Normal
Low Risk
Medium Risk
High Risk
📁 Project Structure
smart-poultry-farm-monitoring-ai/
│
├── backend/
├── frontend/
├── esp32/
├── dataset/
├── docs/
├── models/
├── README.md
└── requirements.txt
📈 Expected Outcomes
Continuous farm monitoring
Improved environmental awareness
Early warning alerts
Better resource management
Enhanced poultry health monitoring
Data-driven decision making
👨‍💻 Team Members
Meghav Kaushik (2547107)
Meghaansh Bhardwaaj (2547106)
Rohit Sharma (2547165)
Loveneesh Mehra (2547099)
👨‍🏫 Project Mentors
Ms. Mittali
Dr. Inam
🏫 Department
CSE Apex (BT AIDS)

📚 Technologies Used
IoT
ESP32
Machine Learning
Artificial Intelligence
Python
Scikit-Learn
FastAPI
Flask
React
PostgreSQL
Firebase
🔮 Future Scope
Mobile Application Integration
Cloud Deployment
SMS/Email Notifications
Additional Environmental Sensors
Computer Vision Based Bird Monitoring
TinyML and Edge AI Deployment
📄 License
This project is developed as part of the Engineering Clinic Project for academic purposes.
