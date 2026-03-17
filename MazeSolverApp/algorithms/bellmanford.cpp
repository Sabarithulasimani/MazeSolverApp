#include <iostream>
#include <vector>
#include <climits>
#include "bellmanford.h"

using namespace std;

struct Edge
{
    int u,v,w;
};

void BellmanFord(int maze[10][10], int n)
{
    int V = n*n;
    vector<Edge> edges;

    int dx[4]={1,-1,0,0};
    int dy[4]={0,0,1,-1};

    for(int i=0;i<n;i++)
    {
        for(int j=0;j<n;j++)
        {
            if(maze[i][j]==1) continue;

            int u=i*n+j;

            for(int k=0;k<4;k++)
            {
                int nx=i+dx[k];
                int ny=j+dy[k];

                if(nx>=0 && ny>=0 && nx<n && ny<n)
                {
                    if(maze[nx][ny]==0)
                    {
                        int v=nx*n+ny;
                        edges.push_back({u,v,1});
                    }
                }
            }
        }
    }

    vector<int> dist(V,INT_MAX);
    dist[0]=0;

    for(int i=0;i<V-1;i++)
    {
        for(auto e:edges)
        {
            if(dist[e.u]!=INT_MAX && dist[e.u]+e.w < dist[e.v])
                dist[e.v]=dist[e.u]+e.w;
        }
    }

    if(dist[V-1]==INT_MAX)
        cout<<"No path found"<<endl;
    else
        cout<<"Shortest distance (Bellman Ford): "<<dist[V-1]<<endl;
}
