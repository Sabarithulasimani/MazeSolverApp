#include <iostream>
#include <cmath>
#include "heuristic.h"

using namespace std;

int heuristic(int x,int y,int gx,int gy)
{
    return abs(gx-x)+abs(gy-y);
}

void HeuristicSearch(int maze[10][10], int n)
{
    int x=0;
    int y=0;

    int goalx=n-1;
    int goaly=n-1;

    bool visited[10][10]={false};

    int dx[4]={1,-1,0,0};
    int dy[4]={0,0,1,-1};

    while(true)
    {
        cout<<"Visit "<<x<<" "<<y<<endl;

        if(x==goalx && y==goaly)
        {
            cout<<"Goal reached using Heuristic Search"<<endl;
            return;
        }

        visited[x][y]=true;

        int bestx=-1;
        int besty=-1;
        int besth=9999;

        for(int i=0;i<4;i++)
        {
            int nx=x+dx[i];
            int ny=y+dy[i];

            if(nx>=0 && ny>=0 && nx<n && ny<n)
            {
                if(maze[nx][ny]==0 && !visited[nx][ny])
                {
                    int h=heuristic(nx,ny,goalx,goaly);

                    if(h<besth)
                    {
                        besth=h;
                        bestx=nx;
                        besty=ny;
                    }
                }
            }
        }

        if(bestx==-1)
        {
            cout<<"Stuck (Hill Climbing local optimum)"<<endl;
            return;
        }

        x=bestx;
        y=besty;
    }
}
