# ShaoRmVs Queue Smart App

**A real-time digital queue management system for smarter, more organized service delivery.**

## About the Project

ShaoRmVs Queue Smart App is a web-based queue management system that helps users take digital tickets, track their queue positions, and receive notifications when their turns are approaching.

The application uses Firebase to support real-time queue updates, student ticket tracking, and staff queue management.

## Key Features

### 1. Student Features

- **Get a Queue Ticket:** Students can request a digital ticket without relying on a paper-based queue.
- **Ticket Number Display:** Displays the student's assigned ticket number.
- **Live Queue Position:** Shows the student's current position in the waiting queue, such as position 1, 10, or 100, depending on the queue.
- **People Ahead:** Displays how many people are ahead of the student.
- **Real-Time Position Updates:** Queue positions update when tickets are called, completed, skipped, or otherwise change status.
- **Now-Serving Display:** Shows the ticket currently being served.
- **Turn Status:** Tracks whether a ticket is waiting, has been called, or has completed service.
- **Notifications:** Provides in-app or browser notifications for relevant queue events.
- **Ringing Sound Alerts:** Supports sound alerts when two or fewer waiting tickets remain ahead and when the student's ticket is called, subject to browser audio permissions and sound activation.

### 2. Staff and Admin Features

- **Secure Staff Login:** Uses Firebase Authentication with email and password.
- **Staff Dashboard:** Provides an interface for managing queue activity.
- **Call Next Ticket:** Allows staff to call the next waiting ticket.
- **Complete Ticket:** Allows staff to mark a ticket as completed.
- **Skip Ticket:** Allows staff to skip a ticket when necessary.
- **Live Queue Monitoring:** Helps staff monitor the current ticket and waiting queue.
- **Serving Information:** Displays the current ticket number and supported serving details.

### 3. Real-Time Firebase Integration

- **Firebase Realtime Database:** Stores queue records and supports live updates.
- **Firebase Authentication:** Handles supported staff sign-in and authentication.
- **Live Ticket Tracking:** Connects tickets to their queue status and position.
- **Queue Synchronization:** Helps keep student and staff queue displays updated as the queue changes.

### 4. User Interface

- Responsive web interface designed for different screen sizes.
- Student-facing ticket and queue-tracking interface.
- Staff-facing queue management dashboard.
- Visible ticket status and queue information.
- Notification and ringing controls for supported browser environments.

## Technologies Used

- HTML5 — application structure
- CSS3 — layout and styling
- JavaScript — application logic and queue interactions
- Firebase Authentication — staff authentication
- Firebase Realtime Database — real-time queue data
- Web Audio API — browser-based ringing sounds
- Browser Notifications API — supported browser notifications

## How the System Works

1. A student opens the application and requests a queue ticket.
2. The application assigns or retrieves the student's ticket information.
3. The student views their ticket number, current queue position, and people ahead.
4. The queue display updates when relevant ticket statuses change.
5. Staff sign in to the staff dashboard.
6. Staff call the next ticket, complete service, or skip a ticket when necessary.
7. Students can monitor the queue and receive supported notifications when their turns approach or are called.

## Requirements

- A modern web browser.
- An internet connection for Firebase-backed functionality.
- A configured Firebase project.
- Firebase Authentication and Realtime Database enabled.
- Appropriate Firebase authentication settings and database security rules.

## Setup and Installation

1. Clone or download the project repository.
2. Open the HTML application file or run it through a local development server.
3. Configure the Firebase web application settings.
4. Enable the required Firebase Authentication sign-in methods.
5. Configure Firebase Realtime Database and appropriate security rules.
6. Create and authorize staff accounts.
7. Test student ticket creation, live queue updates, staff actions, and sound notifications.
8. Deploy the application to a suitable hosting service.

## Browser Sound Requirements

Sound notifications may require the user to activate the sound control or interact with the page first. The application must remain open and connected to Firebase to receive its live updates. Browser permissions and device settings may also affect notifications and sound.

## Deployment

The frontend can be hosted on GitHub Pages or another compatible hosting platform, provided its Firebase configuration and security rules are correct.

If backend functions or other server-side services are required, they must be deployed separately. GitHub Pages does not execute backend server code.

## Security

- Protect staff accounts using Firebase Authentication.
- Apply appropriate Firebase Realtime Database security rules.
- Do not publish passwords, private keys, or Firebase Admin SDK service-account credentials.
- Restrict staff-only queue operations to authorized users.
- Protect students' personal information from unauthorized access.

## Project Status

The application is under development and testing. Live Firebase behaviour, queue consistency, authentication, access permissions, and browser.

## Ownership and Copyright

Copyright © 2026 ShaoRmVs Queue Smart App. All rights reserved by the copyright owner.

The original source code, design, and project materials are intended to remain the property of their respective copyright owner. Unauthorized copying, redistribution, or commercial use is prohibited except where permitted by applicable law.

**Project Name:** ShaoRmVs Queue Smart App  
**Developer:** Shallom MArk Taferanyika
**GitHub Repository:** SHAORMVS-smart-QUEUE-app


## Disclaimer

ShaoRmVs Queue Smart App 