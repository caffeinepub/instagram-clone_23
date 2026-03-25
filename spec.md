# Instagram Clone

## Current State
New project with empty Motoko backend and no frontend implementation.

## Requested Changes (Diff)

### Add
- User authentication and profiles (avatar, bio, username, follower/following counts)
- Photo feed with posts (image, caption, likes, comments, timestamp)
- Stories (horizontal scrollable stories bar at top of feed)
- Like and comment system on posts
- Explore page (grid of public posts)
- Direct messages (simple inbox + conversation view)
- Notifications (likes, comments, follows, DMs)
- Bottom navigation bar (Home, Explore, Post, Notifications, Profile)
- User profile pages with post grid, follower/following counts
- Follow/unfollow functionality
- Admin panel (manage users, posts, flagged content)
- Sample/placeholder content (mock users and posts)

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend: user profiles, posts, stories, likes, comments, follows, DMs, notifications, admin APIs
2. Components: authorization for auth, blob-storage for photo uploads
3. Frontend: Instagram-like UI with bottom nav, feed, explore, DMs, notifications, profile, admin panel
4. Seed with sample content on first load
