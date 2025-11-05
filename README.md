# Heart Rate Limits Calculator

A React Native application that calculates heart rate limits for exercise based on age.

## Formulas

- Lower limit: (220 - age) × 0.65
- Upper limit: (220 - age) × 0.85

## Features

- Simple age input
- Automatic calculation of heart rate limits
- Validation: displays 0 bpm for non-numeric inputs

## Installation

1. Install dependencies:
   ```
   npm install
   ```

2. Start the app:
   ```
   npm start
   ```

## Usage

1. Enter your age in the input field
2. The app automatically calculates and displays your lower and upper heart rate limits in bpm (beats per minute)
3. If you enter non-numeric values (e.g., only commas or dots), the app will display 0 bpm for both limits

## Example

For age 20:
- Lower limit: 130.00 bpm
- Upper limit: 170.00 bpm
