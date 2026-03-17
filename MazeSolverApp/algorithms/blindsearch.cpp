#include <iostream>
#include <queue>
#include "blindsearch.h"

using namespace std;

struct Node
{
    int x;
    int y;
};

void BlindSearch(int maze[10][10], int n)
{
    bool visited[10][10]={false};

    queue<Node> q;

    q.push({0,0});
    visited[0][0]=true;

    int dx[4]={1,-1,0,0};
    int dy[4]={0,0,1,-1};

    while(!q.empty())
    {
        Node cur=q.front();
        q.pop();

        cout<<"Visit "<<cur.x<<" "<<cur.y<<endl;

        if(cur.x==n-1 && cur.y==n-1)
        {
            cout<<"Goal reached using Blind Search"<<endl;
            return;
        }

        for(int i=0;i<4;i++)
        {
            int nx=cur.x+dx[i];
            int ny=cur.y+dy[i];

            if(nx>=0 && ny>=0 && nx<n && ny<n)
            {
                if(!visited[nx][ny] && maze[nx][ny]==0)
                {
                    visited[nx][ny]=true;
                    q.push({nx,ny});
                }
            }
        }
    }

    cout<<"No path found"<<endl;
}
