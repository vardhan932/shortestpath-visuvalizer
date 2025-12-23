package com.example.pathfinder;

import java.util.*;

import org.springframework.stereotype.Service;

@Service
public class DijkstraService {
    int[] dr = {1,-1,0,0};
    int[] dc = {0,0,1,-1};

    public List<Cell> findPath(int rows, int cols, Cell src, Cell dest){
        int INF = (int)1e9;
        int[][] dist = new int[rows][cols];
        boolean[][] visited = new boolean[rows][cols];
        Cell[][] parent = new Cell[rows][cols];

        for(int[] r: dist) Arrays.fill(r, INF);

        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a->a[2]));
        dist[src.row][src.col]=0;
        pq.add(new int[]{src.row, src.col, 0});

        while(!pq.isEmpty()){
            int[] cur = pq.poll();
            int r = cur[0], c = cur[1];
            if(visited[r][c]) continue;
            visited[r][c]=true;
            if(r==dest.row && c==dest.col) break;

            for(int i=0;i<4;i++){
                int nr = r + dr[i], nc = c + dc[i];
                if(nr>=0 && nr<rows && nc>=0 && nc<cols && !visited[nr][nc]){
                    if(dist[r][c]+1 < dist[nr][nc]){
                        dist[nr][nc]=dist[r][c]+1;
                        parent[nr][nc]=new Cell(r,c);
                        pq.add(new int[]{nr,nc,dist[nr][nc]});
                    }
                }
            }
        }

        List<Cell> path=new ArrayList<>();
        Cell cur=dest;
        while(cur!=null){
            path.add(cur);
            cur=parent[cur.row][cur.col];
        }
        Collections.reverse(path);
        return path;
    }
}
