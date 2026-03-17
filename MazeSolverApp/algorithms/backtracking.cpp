#include <iostream>
#include "backtracking.h"

using namespace std;

bool solve(int maze[10][10],int x,int y,int n,bool visited[10][10])
{
    if(x<0||y<0||x>=n||y>=n)
        return false;

    if(maze[x][y]==1||visited[x][y])
        return false;

    cout<<"Visit "<<x<<" "<<y<<endl;

    if(x==n-1 && y==n-1)
    {
        cout<<"Goal reached"<<endl;
        return true;
    }

    visited[x][y]=true;

    if(solve(maze,x+1,y,n,visited)) return true;
    if(solve(maze,x-1,y,n,visited)) return true;
    if(solve(maze,x,y+1,n,visited)) return true;
    if(solve(maze,x,y-1,n,visited)) return true;

    return false;
}

void solveMazeBacktracking(int maze[10][10],int n)
{
    bool visited[10][10]={false};

    solve(maze,0,0,n,visited);
}
