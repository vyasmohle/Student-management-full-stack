# EduTrack - Student Management System
### Installation

1. **Clone the repository**
```bash
cd "Student Management"
```

2. **Setup Backend**
```bash
cd server
npm install
```

Create a `.env` file in the server directory:
```
MONGO_URI=
JWT_SECRET=
PORT=5000
```

3. **Setup Frontend**
```bash
cd ../client
npm install
```

### Running the Application

1. **Start MongoDB** (if running locally)
```bash
mongod
```

2. **Start Backend Server**
```bash
cd server
npm run dev
```
Server runs on: `http://localhost:5000`

3. **Start Frontend Development Server**
```bash
cd client
npm run dev
```
Client runs on: `http://localhost:5173`

### Create Admin Account (Optional)

```bash
cd server
node createAdmin.js
```

Then use these credentials to login as admin.


```
admin@gmail.com
123456
