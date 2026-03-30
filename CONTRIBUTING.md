# Contributing to ScanSolar

Thank you for your interest in contributing to ScanSolar! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Bun or npm/yarn
- Git
- Basic knowledge of React, TypeScript, and Next.js

### Setup

1. Fork the repository
2. Clone your fork locally
3. Install dependencies: `bun install`
4. Set up database: `bun run db:push`
5. Start development server: `bun run dev`

## 📋 Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow ESLint configuration (`bun run lint`)
- Use Prettier for formatting
- Write meaningful commit messages

### Component Guidelines

- Use functional components with hooks
- Follow the existing component structure
- Use shadcn/ui components when possible
- Include proper TypeScript types

### File Structure

```
src/
├── app/                 # Next.js App Router
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   └── *.tsx           # Custom components
├── lib/                # Utility functions
└── types/              # TypeScript type definitions
```

## 🐛 Bug Reports

When filing bug reports, please include:

- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, browser, etc.)
- Screenshots if applicable

## ✨ Feature Requests

For new features, please provide:

- Use case description
- Proposed implementation approach
- Mockups or examples if possible
- Priority level

## 🧪 Testing

- Write tests for new features
- Ensure all tests pass: `bun run test`
- Test on multiple browsers and devices

## 📝 Documentation

- Update README.md for significant changes
- Add inline comments for complex logic
- Update API documentation for new endpoints

## 🔄 Pull Request Process

1. Create a feature branch from `main`
2. Implement your changes
3. Test thoroughly
4. Update documentation
5. Submit a pull request with:
   - Clear title and description
   - Related issues
   - Testing instructions
   - Screenshots if applicable

## 🤝 Code Review

All contributions require review. Reviewers will check:

- Code quality and style
- Functionality and performance
- Security considerations
- Documentation completeness

## 📦 Release Process

Releases are managed through GitHub releases. Version numbers follow semantic versioning.

## 🆘 Getting Help

- Create an issue for questions
- Join our Discord community
- Check existing documentation

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.