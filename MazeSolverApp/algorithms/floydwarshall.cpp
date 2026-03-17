#include <iostream>
#include <climits>
#include "floydwarshall.h"

using namespace std;

void FloydWarshall(int maze[10][10], int n)
{
    int V = n * n;
    int dist[100][100];

    for(int i=0;i<V;i++)
        for(int j=0;j<V;j++)
            dist[i][j] = INT_MAX;

    for(int i=0;i<V;i++)
        dist[i][i] = 0;

    int dx[4] = {1,-1,0,0};
    int dy[4] = {0,0,1,-1};

    for(int i=0;i<n;i++)
    {
        for(int j=0;j<n;j++)
        {
            if(maze[i][j]==1) continue;

            int u = i*n + j;

            for(int k=0;k<4;k++)
            {
                int nx = i + dx[k];
                int ny = j + dy[k];

                if(nx>=0 && ny>=0 && nx<n && ny<n)
                {
                    if(maze[nx][ny]==0)
                    {
                        int v = nx*n + ny;
                        dist[u][v] = 1;
                    }
                }
            }
        }
    }

    for(int k=0;k<V;k++)
        for(int i=0;i<V;i++)
            for(int j=0;j<V;j++)
                if(dist[i][k]!=INT_MAX && dist[k][j]!=INT_MAX)
                    dist[i][j] = min(dist[i][j], dist[i][k]+dist[k][j]);

    int start = 0;
    int goal = V-1;

    if(dist[start][goal] == INT_MAX)
        cout<<"No path found"<<endl;
    else
        cout<<"Shortest distance (Floyd Warshall): "<<dist[start][goal]<<endl;
}
