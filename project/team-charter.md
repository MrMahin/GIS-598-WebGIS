# Team Charter: ASU Gap Time Map
**Team repository:** https://github.com/<ORG-OR-USER>/<REPO-NAME> (to be created at the proposal stage)
**Charter date:** 2026/10/14

## 1. Project Summary

ASU students find it hard to keep track of what is happening on campus. Events are spread across ASU Events, Sun Devil Central, Instagram, and other places. Our project is a "gap time" web map. A student enters where they are, where their next class is, and when it starts. The map then shows the events and places (coffee, food, study spots) they can walk to and still arrive on time, with walking routes. Users can filter by type and time and can plan ahead by picking a future day.

The scope is tentative and will be refined in the proposal (due Oct 28).

## 2. Team and Roles

| Name | Level | Role | Main responsibility |
|---|---|---|---|
| Yi-Wen Mo | GIS 598 | Team Lead, Data Pipeline Lead | Coordinates tasks, keeps the charter and meeting minutes, runs internal code reviews, owns the events data pipeline (ASU events feed, geocoding to buildings, GeoJSON output) |
| Mahin | GIS 598 | Network Analysis Lead |Campus walking network, routing, and reachability (isochrone) logic |
| Cade | GIS 494 |  Schedule Input and Front-End Lead | User input for location, class, and start time, and the filtering interface|

### First Responsibilities (due before Oct 21)

**Yi-Wen Mo**
- [ ] Create the team GitHub repository and add all members
- [ ] Create the starting version of the events data pipeline in the repository (ASU events feed, geocoding to buildings, CSV/GeoJSON output, Leaflet map)
- [ ] Set up the branch and pull request rules
- [ ] Post the project to the Capstone Pitches discussion

**Mahin**
- [ ] Identify and document a campus walking network data source
- [ ] Test a sample walking route between two campus buildings

**Cade**
- [ ] Draft wireframes for the input panel (location, class, start time)
- [ ] Draft wireframes for the filter controls (type, time, future day)

Notes on roles:
- Roles describe who leads an area, not who works alone. Every member contributes real code or content, commits under their own GitHub account, and must be able to explain any part of the application.
- Shared tasks that rotate: data quality checks on events and places, documentation, testing, and presentation slides.
- Roles may be adjusted by team agreement if the project scope changes.

## 3. Working Agreement

**Meetings**
- Weekly team meeting: After WebGIS classes
- Short check-in (15 minutes or less) when needed before a deadline.

**Communication**
- Main channel: Whatsapp, zoom.
- Members check the channel at least once a day and reply to direct questions within 24 hours.
- Urgent matters get a direct message to the Team Lead and a mention in the main channel.

**Code and commits**
- All capstone code lives in the team repository.
- Everyone commits under their own GitHub account.
- No direct pushes to `main`. Changes go through pull requests, and at least one other member reviews before merging.
- Commit messages are short and describe the change (for example, "Add geocoding fallback for unmatched buildings").

**Deadlines and time**
- Each member aims to finish assigned work at least 24 hours before an assignment deadline so the team can review it.
- Each assignment (charter, proposal, milestone, peer code review, final deliverable, presentation) has one owner who coordinates the final submission.

## 4. Decision Process

1. **Discuss first.** When members disagree, each person explains their position and the reason. We try to reach consensus in the main channel or at the next meeting.
2. **Test with evidence.** If the disagreement is technical (for example, which routing library to use), we compare options against the project requirements, data availability, and the time left. A small prototype or quick test is preferred over a long debate.
3. **Vote.** If consensus is not reached, we hold a simple majority vote. Each member has one vote.
4. **Tie or deadlock.** If the vote is tied or the team is stuck, the Team Lead makes the final decision and records the reason in the meeting notes.
5. **Escalation.** If a disagreement affects fairness, grading, or the team's ability to work together, the Team Lead contacts the instructor for guidance.


## 5. Disappearing-Member Clause

If a member stops responding or stops contributing, the team follows these steps:

1. **After 24 hours of silence** (no reply in the main channel, and no commit or update on assigned tasks), the Team Lead sends a direct message, and another member also tries to reach them.
2. **After 5 days of silence or one missed meeting without notice,** the Team Lead sends an email and sets a clear deadline (24 hours) to confirm they are still active.
3. **After 7 days without a response,** the Team Lead informs the instructor and lets them know which tasks are affected.
4. **Redistribution of work.** The remaining members divide the missing member's unfinished tasks, starting with those that block the next deadline. We reduce scope if needed, in line with the principle that a small application that works completely is better than a larger one that does not. Decisions are recorded in the meeting notes.
5. **Contribution record.** Commit history and issue assignees serve as the record of who did what. Work already merged stays in the repository under the original author's name.
6. **Returning members.** If the member returns, they meet with the Team Lead to agree on a realistic role for the remaining time.

Notice in advance is always better. A member who knows they will be unavailable (illness, travel, exams) tells the team as early as possible, and the team adjusts the plan together.

## 6. Key Dates

| Checkpoint | Due date |
|---|---|
| Team Formation and Charter | Oct 14 |
| Proposal (problem, requirements, wireframes, architecture, team repository) | Oct 28 |
| Milestone Prototype (5-minute presentation) | Nov 18 |
| Peer Code Review | See Canvas |
| Final Deliverable and Presentation | Nov 30 |