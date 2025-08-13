# Quirkyvation - Motivational Quotes Platform

## Overview
Quirkyvation is a motivational quotes platform designed to deliver personalized and unique motivational quotes daily. It combines a curated database of quotes with limited LLM-generated custom quotes to inspire users consistently.

## Features

- **Daily Quote Limits**
  - Each user receives **5 unique and random motivational quotes per day** from the stored database.
  - A global pool of **25 LLM-generated custom quotes per day** is available, randomly distributed to among users.

- **User Interaction**
  - Logged-in users can save and view their favorite quotes.
  - Weekly quote contests where users submit their own motivational quotes.
  - Voting on user-submitted quotes allowed (1 vote per user per week).

- **Anonymous Users**
  - Access to 5 daily quotes.
  - May randomly receive one LLM-generated quote from the daily limited pool.
  - No history or favorites saved.

## Architecture

- **Backend**
  - Quote storage in a database.
  - API for fetching quotes, submitting user quotes, voting, and managing favorites.
  - Rate-limiting and quota management for daily quotes and LLM-generated quote distribution.

- **Frontend**
  - Flutter app (planned) for mobile user interaction.
  - Interfaces with backend API to provide quotes, submit and vote on quotes, and manage user preferences.

## Usage

- Users receive 5 motivational quotes daily.
- Logged-in users get enhanced features: save favorites, submit quotes, and vote.
- Random distribution of limited LLM-generated quotes to add variety and freshness.

## Future Improvements

- Enhance LLM integration for more personalized quotes.
- Add push notifications for daily quotes.
- Implement social sharing features.
- Expand contest mechanics and rewards.

---