AWS Student Management System
Project Overview
A cloud computing practice project for student management using Amazon DynamoDB, Node.js and Amazon EC2. This repository documents the deployment and GitHub upload workflow for the application.
Technologies Used
- Amazon EC2 — application hosting environment
- Amazon DynamoDB — NoSQL database
- Node.js and npm — application runtime and dependency management
- HTML, CSS and JavaScript — web interface technologies
- Git and GitHub — version control and repository hosting
Architecture
User / Web Browser
        |
        v
Amazon EC2 (Node.js application)
        |
        v
Amazon DynamoDB
Project Structure
stud-management/
├── public/             # Frontend files
├── server.js           # Application server
├── package.json        # Project dependencies
├── package-lock.json   # Dependency lock file
├── .gitignore          # Excluded local files
└── README.md           # Project documentation
Setup Instructions
Clone the repository and install dependencies:
git clone https://github.com/KanchanChaudhari29/stud-management.git
cd stud-management
npm install
Configure the DynamoDB table, AWS region and any required environment variables according to the application source. Use an EC2 IAM role with appropriate DynamoDB permissions rather than hardcoded AWS keys.

Start the application:
node server.js
Use the application port configured in the source code to access the web interface. Restrict EC2 security group access appropriately.
Security Practices
- Keep .env, private keys and AWS credentials out of GitHub.
- Exclude node_modules/ from version control.
- Use least-privilege IAM permissions.
- Stop or delete unused AWS resources to avoid unnecessary charges.
Learning Outcomes
- Working with an application on Amazon EC2
- Understanding cloud application integration with DynamoDB
- Installing Node.js dependencies on Linux
- Using Git and GitHub for project documentation and version control
Repository Maintainer
Kanchan Chaudhari — GitHub profile
Acknowledgements
Original training project: VSwaroop07/DynamoDBcode. This repository is a learning and deployment practice project based on the instructor's source code. Original authorship is retained.
