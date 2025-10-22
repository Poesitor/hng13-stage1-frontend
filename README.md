# Profile Application

A responsive, multi-page web application featuring a profile card, contact form, and about me page with full accessibility support.

## 🚀 Features

### Profile Page

- Interactive profile card with user information
- Real-time clock display
- Social media links with icons
- Avatar upload functionality
- Responsive design that works on all devices

### Contact Page

- Fully validated contact form
- Real-time error messaging
- Success confirmation
- Accessible form controls with proper ARIA labels

### About Me Page

- Reflective sections about goals and aspirations
- Semantic HTML structure
- Responsive layout

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables and Flexbox
- **JavaScript** - Form validation and interactivity
- **Font Awesome** - Icons
- **Responsive Design** - Mobile-first approach

## 📱 Pages & Components

### Profile Card (`/` or Profile Page)

- **User Information**: Name, bio, avatar
- **Social Links**: Twitter, LinkedIn, GitHub with icons
- **Interactive Elements**:
  - Real-time clock
  - Avatar upload
  - Hobbies and dislikes sections

### Contact Form (`/contact`)

- **Required Fields**:
  - Full Name (`test-contact-name`)
  - Email (`test-contact-email`)
  - Subject (`test-contact-subject`)
  - Message (`test-contact-message`)
- **Validation**:
  - All fields required
  - Valid email format
  - Minimum 10-character message length
- **Accessibility**: Proper labels and ARIA attributes

### About Me Page (`/about`)

- **Sections**:
  - Bio (`test-about-bio`)
  - Program Goals (`test-about-goals`)
  - Areas of Low Confidence (`test-about-confidence`)
  - Note to Future Self (`test-about-future-note`)
  - Extra Thoughts (`test-about-extra`)

## 🎯 Accessibility Features

- Semantic HTML structure
- ARIA labels and descriptions
- Keyboard navigation support
- Focus indicators
- Screen reader compatible
- Color contrast compliance
- Responsive design for all devices

## 📋 Data Test IDs

### Profile Page

- `test-profile-card` - Main profile card container
- `test-user-name` - User's name
- `test-user-avatar` - Profile image
- `test-user-bio` - User biography
- `test-user-time` - Current time display
- `test-user-social-links` - Social media links container
- `test-user-social-twitter` - Twitter link
- `test-user-social-linkedin` - LinkedIn link
- `test-user-social-github` - GitHub link
- `test-user-hobbies` - Hobbies list
- `test-user-dislikes` - Dislikes list

### Contact Page

- `test-contact-page` - Contact page container
- `test-contact-name` - Name input field
- `test-contact-email` - Email input field
- `test-contact-subject` - Subject input field
- `test-contact-message` - Message textarea
- `test-contact-submit` - Submit button
- `test-contact-error-name` - Name error message
- `test-contact-error-email` - Email error message
- `test-contact-error-subject` - Subject error message
- `test-contact-error-message` - Message error message
- `test-contact-success` - Success message

### About Page

- `test-about-page` - About page container
- `test-about-bio` - Biography section
- `test-about-goals` - Goals section
- `test-about-confidence` - Confidence areas section
- `test-about-future-note` - Future note section
- `test-about-extra` - Extra thoughts section

## 🚀 Installation & Usage

1. **Clone or Download** the HTML file
2. **Open** `index.html` in a web browser
3. **Navigate** between pages using the top navigation

### For Development

```bash
# No build process required - it's a single HTML file!
# Simply open index.html in your browser
```
# hng13-stage1-frontend
