# Models Catalog Updater

A TypeScript-based utility for fetching and updating AI model catalogs from GitHub's model registry.

## Overview

This project provides a simple script to fetch the latest AI model catalog from GitHub's model registry and store it locally as a JSON file. The catalog contains information about various AI models including their capabilities, limits, and metadata.

## Features

- Fetches the latest model catalog from GitHub's model registry
- Stores the catalog data in a local JSON file
- Handles HTTP errors and provides informative logging
- Written in TypeScript for type safety

## Project Structure

```
models/
├── update_models.ts          # Main script to update the models catalog
├── models.json               # Generated file containing the model catalog (not tracked in git)
├── models_url                # URL file containing the catalog endpoint
├── base_url                  # URL file containing the base inference endpoint
├── package.json              # Project dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── pnpm-lock.yaml            # Package lock file
└── README.md                 # This file
```

## Prerequisites

- Node.js (version 16 or higher)
- pnpm (recommended) or npm

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd models
```

2. Install dependencies:
```bash
pnpm install
```

## Usage

### Update Models Catalog

To fetch the latest models catalog and update the local `models.json` file:

```bash
pnpm run update
```

This will:
1. Read the catalog URL from `models_url` file
2. Fetch the latest model data from GitHub's model registry
3. Save the data to `models.json` with proper formatting
4. Output success or error messages to the console

### Configuration Files

- **`models_url`**: Contains the URL to the models catalog endpoint (`https://models.github.ai/catalog/models`)
- **`base_url`**: Contains the base inference endpoint URL (`https://models.github.ai/inference`)

## Data Format

The generated `models.json` file contains an array of model objects with the following structure:

```typescript
interface Model {
  id: string;
  name: string;
  publisher: string;
  summary: string;
  rate_limit_tier: string;
  supported_input_modalities: string[];
  supported_output_modalities: string[];
  tags: string[];
  registry: string;
  version: string;
  capabilities: string[];
  limits: {
    max_input_tokens: number;
    max_output_tokens: number;
  };
  html_url: string;
}
```

## Development

### Dependencies

- **TypeScript**: Type safety and modern JavaScript features
- **ts-node**: Run TypeScript files directly
- **@types/node**: Type definitions for Node.js

### Build and Run

The project uses TypeScript with the following configuration:
- Target: ES2023
- Module: CommonJS
- Strict type checking enabled

### Scripts

- `pnpm run update`: Execute the update script using ts-node

## Error Handling

The script includes comprehensive error handling:
- HTTP status code validation
- Network error catching
- JSON parsing error handling
- File system operation error handling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test the update script
5. Submit a pull request

## License

[Add appropriate license information here]

## Support

For issues and questions, please open an issue in the project repository.
