\# JusticeBridge ⚖️



\### Smart Bilingual Legal Assistance System



JusticeBridge is an AI-powered legal assistance platform designed to make legal information more accessible to people, especially those in rural and semi-urban communities.



It helps users understand legal procedures, explore relevant legal information, and get structured guidance in Tamil and English.



\## 🌟 Key Features



\- \*\*Bilingual Assistance:\*\* Supports Tamil and English.

\- \*\*Legal Query Assistance:\*\* Helps users understand legal queries and procedures.

\- \*\*AI-Based Guidance:\*\* Uses retrieval-based legal information and structured responses.

\- \*\*Voice Input:\*\* Supports voice-based interaction.

\- \*\*Case Management:\*\* Helps users maintain their case history.

\- \*\*Document Guidance:\*\* Provides guidance related to legal documents.

\- \*\*User Authentication:\*\* Supports secure user access.



\## 🛠️ Tech Stack



| Component | Technologies |

|---|---|

| Frontend | React.js, HTML, CSS, JavaScript |

| Backend | Node.js, Express.js |

| Database | MongoDB Atlas |

| API | REST API |



\## 📁 Project Structure



```text

JusticeBridge/

│

├── backend/

│   ├── config/

│   ├── data/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   ├── utils/

│   ├── package.json

│   └── server.js

│

├── frontend/

│   └── dist/

│

├── .gitignore

└── README.md

```



\## ⚙️ Installation and Setup



\### 1. Clone the repository



```bash

git clone https://github.com/PradhakshanaVasudevan/JusticeBridge.git

cd JusticeBridge

```



\### 2. Set up the backend



```bash

cd backend

npm install

```



\### 3. Configure environment variables



Create a `.env` file inside the `backend` folder.



```env

PORT=5001

MONGO\_URI=your\_mongodb\_atlas\_connection\_string

```



Replace the placeholder with your MongoDB Atlas connection string.



\### 4. Start the backend



```bash

npm start

```



The backend runs at:



`http://localhost:5001`



The bundled frontend is served at:



`http://localhost:5001/jb`



\## 🔐 Security



\- Environment variables are used for sensitive configuration.

\- Database credentials should never be committed to GitHub.

\- The `.env` file is excluded using `.gitignore`.



\## 🎯 Project Objective



To bridge the legal awareness gap by providing accessible, understandable, and bilingual legal information through technology.



\## ⚠️ Disclaimer



JusticeBridge provides general legal information and guidance. It is not a substitute for professional legal advice.



\---



\*\*Developed as a project to improve access to legal information through technology.\*\*

