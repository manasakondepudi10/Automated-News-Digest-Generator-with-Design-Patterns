# Automated News Digest Generator

## Project Description

Automated News Digest Generator is a Node.js command-line application that fetches top news headlines from multiple categories using the GNews API, removes duplicate articles using URL normalization, and generates a structured HTML news digest.

The project demonstrates:

* REST API integration
* Singleton Design Pattern
* Builder Design Pattern
* Data processing and deduplication
* Unit testing with Jest
* Mocking external API calls

---

## Setup

### Clone the Repository

```bash
git clone <repository-url>
cd automated-news-digest-generator
```

### Install Dependencies

```bash
npm install
```

---

## Configuration

Create a configuration file from the provided example:

```bash
cp config.json.example config.json
```

Open `config.json` and add your GNews API key:

```json
{
  "apiKey": "YOUR_GNEWS_API_KEY",
  "categories": [
    "technology",
    "business",
    "science",
    "health",
    "sports"
  ],
  "outputFile": "output/digest.html"
}
```

You can obtain a free API key from:

https://gnews.io

---

## Running the Application

Generate the daily news digest:

```bash
npm start
```

After successful execution, the HTML digest will be created at:

```text
output/digest.html
```

---

## Running Tests

Run all unit tests:

```bash
npm test
```

Expected output:

```text
PASS tests/ConfigService.test.js
PASS tests/HTMLBuilder.test.js
PASS tests/deduplication.test.js
PASS tests/main.test.js
```

---

## Project Structure

```text
automated-news-digest-generator/
│
├── src/
│   ├── builders/
│   │   └── HTMLBuilder.js
│   │
│   ├── config/
│   │   └── ConfigService.js
│   │
│   ├── services/
│   │   └── NewsApiClient.js
│   │
│   └── utils/
│       └── deduplicate.js
│
├── tests/
│   ├── ConfigService.test.js
│   ├── HTMLBuilder.test.js
│   ├── deduplication.test.js
│   └── main.test.js
│
├── output/
├── config.json.example
├── package.json
├── index.js
└── README.md
```

---

## Design Patterns Used

### Singleton Pattern

`ConfigService` is implemented as a Singleton to ensure configuration is loaded only once and shared throughout the application.

### Builder Pattern

`HTMLBuilder` incrementally constructs the HTML digest, keeping HTML generation clean and maintainable.

---

## Features

* Fetches news from five categories
* Removes duplicate articles using URL normalization
* Generates structured HTML output
* Uses design patterns for maintainability
* Includes automated unit tests
* Uses mocked API calls during testing
