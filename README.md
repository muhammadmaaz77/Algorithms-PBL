# Campus Route Finder (BFS)

An Analysis of Algorithms PBL project that finds the shortest route (fewest path segments) between two campus locations using Breadth-First Search (BFS).

## Author
- **Name:** Muhammad Maaz
- **Roll Number:** F23605075
- **Repository:** https://github.com/muhammadmaaz77/Algorithms-PBL.git

## Features
- Finds the route with the fewest edges between any two campus locations using BFS.
- Displays the full route, total step count, and BFS visit order.
- Interactive SVG graph that highlights the shortest path in red.
- Editable path list (`PlaceA, PlaceB`, one two-way path per line) so you can test custom campus maps.
- Handles `start = destination` (0 steps) and unreachable destinations (`No route found.`).
- Zero dependencies — runs directly in any modern web browser.

## How to Run
1. Keep `index.html` and `bfs.js` in the same folder.
2. Open `index.html` in any modern web browser (no installation or server required).
3. Select the **From** and **To** locations from the dropdown menus and click **Find route**.
4. Optionally edit the paths text box (format: `PlaceA, PlaceB`) to test a custom map.

## Time and Space Complexity
Let `V` be the number of places (vertices) and `E` be the number of paths (edges):

- **Time Complexity: `O(V + E)`**
  - Building the undirected adjacency list: `O(V + E)`
  - Each vertex is enqueued and dequeued at most once (`O(1)` dequeue using a head index): `O(V)`
  - Each adjacency list is scanned at most once (total length `2E`): `O(E)`
  - Path reconstruction via parent pointers: `O(V)`
  - *(Best case for the search itself: `O(1)` when start equals destination. Worst case: destination is last or unreachable.)*
- **Space Complexity: `O(V + E)`**
  - Adjacency list storage: `O(V + E)`
  - Queue, `parent` map, and `order` array: `O(V)`

## Sample Test Cases
| Start | Destination | Route | Steps |
| :--- | :--- | :--- | :---: |
| Gate | Lab | Gate → Admin → CS Block → Lab | 3 |
| Gate | Sports | Gate → Parking → Cafeteria → Hostel → Sports | 4 |
| Gate | Gate | Gate | 0 |
| Gate | Clinic *(disconnected `Mosque, Clinic`)* | No route found. | - |

> **Note:** The default map is a sample unweighted layout, not a surveyed campus map. For real distances (weighted edges), Dijkstra's algorithm would be required.
