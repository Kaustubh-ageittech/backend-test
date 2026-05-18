# Backend Test Mock - Ageit Endorse Technology

A comprehensive online testing platform for assessing backend development knowledge. Built with React, featuring real-time form validation, timed tests, responsive design, and full accessibility support.

## 🌟 Features

✅ **Candidate Registration Form** - Collects candidate information with validation  
✅ **Timed Test** - 25-minute countdown with auto-submission  
✅ **30 Backend Questions** - Covering Node.js, databases, APIs, security, deployment  
✅ **Question Palette** - Visual progress tracking with color-coded status  
✅ **Instant Feedback** - Real-time score calculation and detailed results  
✅ **Mobile Responsive** - Works seamlessly on desktop, tablet, and mobile  
✅ **Accessibility Ready** - ARIA labels, keyboard navigation, screen reader support  
✅ **Error Handling** - Graceful error boundaries and user-friendly messages  
✅ **Form Validation** - Email, phone, DOB, and name validation

## 📋 Quick Start

### Prerequisites

- Node.js 14+ and npm

### Installation

```bash
# Clone repository
git clone <repo-url>
cd backendtest

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── constants/
│   └── questions.js              # All 30 test questions
├── utils/
│   ├── validation.js             # Form validation logic
│   └── api.js                    # API integration (future)
├── components/
│   ├── CandidateForm/            # Registration form
│   ├── QuestionsCard/            # Question display component
│   ├── ResultPage/               # Test results
│   ├── ErrorBoundary/            # Error handling
│   └── TestPage/                 # Main test interface
├── pages/
│   ├── InstructionsPage.jsx      # Test instructions
│   ├── TestPage.jsx              # Test page wrapper
│   └── TestWithInstructions.jsx  # Combined flow
└── App.js                        # Main app component
```

## 🎯 How to Use

### 1. **Registration**

- Enter candidate name (2-50 characters)
- Select date of birth (must be 18+)
- Enter email (valid format required)
- Optionally enter 10-digit contact number
- Click "Start Test"

### 2. **Taking the Test**

- Review instructions (2 min read time)
- Answer 30 questions in 25 minutes
- Use question palette to navigate or jump to questions
- Mark questions for review with 📍 button
- Questions are color-coded:
  - **White**: Not visited
  - **Red**: Not answered
  - **Green**: Answered
  - **Purple**: Marked for review

### 3. **Results**

- View final score and percentage
- See letter grade (A-F)
- Check pass/fail status (70% required)
- Review performance statistics
- Get personalized feedback

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# API endpoint (optional, for backend integration)
REACT_APP_API_URL=http://localhost:5000/api

# React environment
REACT_APP_ENV=development
```

### Customize Test Duration

In `src/pages/TestPage.jsx`:

```javascript
const [timeLeft, setTimeLeft] = useState(25 * 60); // Change 25 to desired minutes
```

## 📊 Validation Rules

| Field       | Rules                | Example          |
| ----------- | -------------------- | ---------------- |
| **Name**    | 2-50 characters      | John Doe         |
| **Email**   | Valid email format   | user@example.com |
| **DOB**     | 18-80 years old      | 1990-01-15       |
| **Contact** | 10 digits (optional) | 9876543210       |

## 🎨 Customization

### Colors

Edit color schemes in CSS files:

- Primary: `#667eea` and `#764ba2`
- Success: `#4caf50`
- Error: `#d32f2f`

### Questions

Edit questions in `src/constants/questions.js`:

```javascript
{
  question: "Your question here?",
  options: ["Option 1", "Option 2", "Option 3", "Option 4"],
  answer: "Option 2"
}
```

### Test Duration

Change timer value in `src/pages/TestPage.jsx` (line 31):

```javascript
const [timeLeft, setTimeLeft] = useState(25 * 60); // In seconds
```

## 🔌 Backend Integration

### API Endpoints Required

**Submit Candidate**

```
POST /api/candidates
Body: { name, email, dob, contact }
Response: { candidateId, status }
```

**Submit Results**

```
POST /api/results
Body: { candidateId, score, totalQuestions, duration }
Response: { resultId, saved }
```

**Fetch Results**

```
GET /api/results/{candidateId}
Response: { score, percentage, grade, timestamp }
```

See `src/utils/api.js` for implementation examples.

## ♿ Accessibility Features

✅ ARIA labels on all interactive elements  
✅ Semantic HTML (form, fieldset, legend)  
✅ Keyboard navigation support  
✅ Screen reader friendly  
✅ Color contrast compliance (WCAG AA)  
✅ Error messages linked to form fields  
✅ Live regions for status updates  
✅ Focus management

Test with:

- Screen readers: NVDA (Windows), VoiceOver (Mac)
- Keyboard: Tab, Shift+Tab, Enter, Space
- DevTools: Lighthouse Accessibility audit

## 📱 Responsive Design

- **Mobile** (< 600px): Single column, full-width inputs
- **Tablet** (600-1024px): Adjusted spacing and touch targets
- **Desktop** (> 1024px): Full layout with side-by-side components

## 🧪 Testing

```bash
# Run tests
npm test

# Run specific test file
npm test CandidateForm.test.js

# Coverage report
npm test -- --coverage
```

## 🐛 Troubleshooting

| Problem                     | Solution                                           |
| --------------------------- | -------------------------------------------------- |
| Form validation not working | Check `src/utils/validation.js` exports            |
| Questions not loading       | Verify `QUESTIONS` in `src/constants/questions.js` |
| Timer issues                | Ensure timeLeft is initialized as number           |
| API errors                  | Check `.env` file and backend server               |
| Styling issues              | Clear browser cache and rebuild                    |

## 📚 Documentation

- [Improvements Documentation](./IMPROVEMENTS.md) - Detailed feature list
- [React Documentation](https://reactjs.org/)
- [Create React App](https://facebook.github.io/create-react-app/)

## 📝 Available Scripts

```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from CRA (one-way operation)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Open a Pull Request

## 📄 License

This project is proprietary and confidential - Ageit Endorse Technology

## 📞 Support

For issues or questions, please contact support@ageittest.com

---

**Version**: 2.0  
**Last Updated**: January 2026  
**Status**: Production Ready ✅

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
