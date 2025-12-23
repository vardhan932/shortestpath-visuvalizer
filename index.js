const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const dr = [1, -1, 0, 0];
const dc = [0, 0, 1, -1];

// BFS to find shortest path avoiding obstacles
function findPath(rows, cols, source, destination, obstacles) {
    let visited = Array.from({length: rows}, () => Array(cols).fill(false));
    let parent = Array.from({length: rows}, () => Array(cols).fill(null));

    const obstacleSet = new Set(obstacles.map(o => `${o.row},${o.col}`));

    let queue = [];
    queue.push(source);
    visited[source.row][source.col] = true;

    while(queue.length > 0){
        const cur = queue.shift();
        if(cur.row === destination.row && cur.col === destination.col) break;

        for(let i=0;i<4;i++){
            const nr = cur.row + dr[i];
            const nc = cur.col + dc[i];
            if(nr>=0 && nr<rows && nc>=0 && nc<cols && !visited[nr][nc] && !obstacleSet.has(`${nr},${nc}`)){
                visited[nr][nc] = true;
                parent[nr][nc] = cur;
                queue.push({row: nr, col: nc});
            }
        }
    }

    let path = [];
    let cur = destination;
    while(cur){
        path.push(cur);
        cur = parent[cur.row][cur.col];
    }
    path.reverse();
    return path;
}

app.post('/shortest-path', (req, res) => {
    const {rows, cols, source, destination, obstacles} = req.body;
    const path = findPath(rows, cols, source, destination, obstacles || []);
    res.json(path);
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
