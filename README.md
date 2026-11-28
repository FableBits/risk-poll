# risk-poll

A scrollytelling data story about how people around the world experience risk, based on the [Lloyd's Register Foundation World Risk Poll](https://wrp.lrfoundation.org.uk/).

## The concept

The World Risk Poll asks people in around 140 countries about the risks they face in daily life: what threatens their safety, what they worry about, whether they have experienced discrimination, and how well they could cope with a disaster. This project turns those answers into a story that unfolds as the reader scrolls.

The story is organised in four categories:

- **Main Risks**: the greatest risk to people's safety, whether they feel safer than five years ago, recent disasters, and climate change.
- **Worry/Experience**: food, water, violent crime, severe weather, mental health and work, each shown as worry next to actual experience.
- **Discrimination**: experiences of discrimination due to skin color, gender, religion, ethnicity and disability.
- **Resilience**: how well people could cope with a disaster at the individual, household, community and society level.

Each question is shown as a line chart across the survey years (2019, 2021, 2023 and 2025, where available). Readers can choose a country or a global region, narrow the view by demographic group, and compare their selection with the country or region average, the average for the same demographic group worldwide, and the global average.

## How the story works

The page uses the scrollytelling method: text passes over a fixed chart area, and each scroll step changes what the chart shows. [Scrollama](https://github.com/russellsamora/scrollama) detects which step the reader has reached, and [D3.js](https://d3js.org/) draws and animates the charts.

A question first appears as a single panel for the reader's selection. The comparison panels are then revealed one by one on the next steps. A category bar at the bottom of the screen shows where the reader is, and its menus let them jump to any category intro or question.

## Data pipeline

1. **Source data.** The raw survey data was downloaded as parquet files from the Lloyd's Register Foundation download page, one file per survey year, and imported into a MySQL database (`risk_poll.sql`).
2. **Checking the weights.** The weighted percentages were checked against the figures published on the World Risk Poll website, to confirm the correct weight column (`PROJWT`).
3. **Cube tables.** Two cube tables were created in SQL and populated with Python and pandas (`risk_poll_cubes.py`). Each table holds the weighted percentage of every answer, for every question, year and demographic group:
   - `risk_cube_country`: by country, with one demographic dimension at a time.
   - `risk_cube_glr`: by global region (15 regions), with up to two demographic dimensions combined.

   Both tables also include global figures. The demographic dimensions are gender, age group, education, income group and urbanicity.
4. **JSON files.** The cube tables were split into small JSON files by question and place, and further by year (and, for regions, by dimension) where a file would otherwise be too large (`risk_to_json.py`). The browser loads only the files it needs for the current view.

### Notes on the data

- All percentages are weighted with the survey's projection weights.
- Groups with fewer than 30 respondents are flagged as low sample, and the charts mark them as such.
- Some questions were asked differently in 2019 or were not asked in every year. Those years are left out for the affected questions.
- The resilience questions are scores between 0 and 1. For the charts, they are grouped into five levels, from "Barely" to "Definitely".

## Front end

The story is plain HTML, CSS and JavaScript, with no build step:

- `index.html`: the story text, the scroll steps and the chart containers.
- `style.css`: layout and styling for desktop and mobile.
- `script.js`: loads the data, handles the reader's selections, draws the charts and runs the scroll steps.

## Embedding in a blog post

`story-transition.js` embeds the story in a blog post, where it is published on [Sleuthing Maps](https://sleuthingmaps.com/). The post contains a short intro block. When the reader scrolls past it, the script brings in the story full screen. The story then moves with the blog page's own scroll, so the reading experience stays smooth and the reader can continue to the rest of the post afterwards.

## Repository structure

```
index.html            story page
style.css             styles
script.js             charts, selections and scroll logic
story-transition.js   embedding the story in a blog post
risk_poll.sql         database preparation and cube table definitions
risk_poll_cubes.py    populating the cube tables with weighted percentages
risk_to_json.py       exporting the cube tables to JSON
data/
  country/            JSON files by question and country
  glregion/           JSON files by question, global region, year and dimension
```

## Running locally

The story loads its data with `fetch`, so it needs to be served from a local web server, not opened as a file. From the repository folder:

```
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Data source

Lloyd's Register Foundation World Risk Poll, conducted by Gallup. All analysis and interpretation in this project are the author's own.
