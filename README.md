# Augmented Reality Based System for Monitoring Patient Vitals and Clinical Status

An end-to-end IoT and Augmented Reality healthcare monitoring system designed to give ICU doctors and nurses hands-free, real-time access to patient vital signs at the bedside.

![System Architecture](docs/images/system_architecture.jpg)

## System Overview

1. **Bedside Edge Node (`firmware/vitals_sensor_node` & `firmware/cloud_gateway_nodemcu`):**
   - **MAX30100 Sensor:** Measures Heart Rate (BPM) and Blood Oxygen Saturation (SpO2) using Photoplethysmography (PPG) with digital low-pass/high-pass filtering.
   - **Blood Pressure & Temperature Unit:** Measures systolic/diastolic blood pressure via an HX710B barometric pressure sensor and arm cuff, alongside body temperature via an NTC thermistor.
   - **Cloud Sync & Threshold Alerts:** NodeMCU (ESP8266) streams real-time patient telemetry to a **Supabase** PostgreSQL database over Wi-Fi and triggers an auditory buzzer alarm if vitals cross doctor-configured upper or lower thresholds.

2. **AR Smart Glasses (`firmware/ar_glasses_cam` & `firmware/ar_glasses_oled`):**
   - **ESP32-CAM:** Captures patient bed QR codes, encodes frames to Base64, and transmits them to the backend API.
   - **OLED Heads-Up Display:** An Arduino Nano parses incoming vital signs over serial and renders them onto a 128x64 **SSD1306 OLED** display mounted in the clinician's line of sight.

3. **Clinician Web Portal (`web_portal`):**
   - Built with **Next.js** and **Tailwind CSS**, providing medical staff with ward-wide vital summaries, latest bedside metrics, and manual data entry fallback.
   - Includes serverless API routes (`/api`, `/apitest`, `/apitest/vitals`) powered by `jsQR` to decode QR code frames and query Supabase.

## Hardware Prototype & Live AR HUD

| Wearable AR Glasses Prototype | Live OLED Heads-Up Display (HUD) |
| :---: | :---: |
| ![AR Glasses Prototype](docs/images/ar_glasses_prototype.jpg) | ![Live AR HUD](docs/images/ar_hud_live_view.jpg) |

## Clinician Web Dashboard

![Clinician Web Dashboard](docs/images/web_portal_dashboard.png)

## Repository Structure

```text
ar-patient-vitals-monitoring/
├── firmware/
│   ├── vitals_sensor_node/       # Arduino Nano sketches (MAX30100, HX710B BP, NTC Thermistor)
│   ├── cloud_gateway_nodemcu/    # NodeMCU ESP8266 Supabase sync & threshold buzzer control
│   ├── ar_glasses_cam/           # ESP32-CAM QR capture & HTTP POST client
│   └── ar_glasses_oled/          # Arduino Nano SSD1306 OLED HUD display driver
├── web_portal/                   # Next.js frontend & serverless QR decoding API
├── docs/
│   ├── FYP_Report.pdf            # Complete Final Year Project thesis report
│   ├── Presentation.pptx         # Project defense presentation slides
│   └── images/                   # System architecture, hardware prototype, and UI screenshots
├── .gitignore
└── README.md
```

## Setup & Configuration

### 1. Firmware Setup
1. Open the `.ino` files inside `firmware/` using the Arduino IDE.
2. Copy `secrets.example.h` to `secrets.h` inside both `firmware/cloud_gateway_nodemcu/` and `firmware/ar_glasses_cam/`, and fill in your Wi-Fi credentials, Supabase URL/Anon Key, and deployed API endpoint.
3. Install required Arduino libraries (`MAX3010x`, `HX710B`, `LiquidCrystal_I2C`, `ESP32_Supabase`, `ArduinoJson`, `esp32cam`, `Adafruit_GFX`, `Adafruit_SSD1306`) and flash each microcontroller.

### 2. Web Portal Setup
1. Navigate to `web_portal/` and install dependencies:
   ```bash
   cd web_portal
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your Supabase credentials:
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Database Schema (Supabase / PostgreSQL)

```sql
CREATE TABLE patient_vitals (
  id SERIAL PRIMARY KEY,
  bed_number INTEGER NOT NULL,
  heart_rate INTEGER,
  spo2 INTEGER,
  temperature FLOAT,
  blood_pressure_upper INTEGER,
  blood_pressure_lower INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Documentation & Slides
- [Full Project Report (PDF)](docs/FYP_Report.pdf)
- [Defense Presentation Slides (PPTX)](docs/Presentation.pptx)
