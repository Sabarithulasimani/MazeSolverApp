#include <iostream>
#include "algorithms/bfs.h"
#include "algorithms/dfs.h"
#include "algorithms/backtracking.h"

using namespace std;

int maze[10][10];
int n = 5;

void loadMaze()
{
    int temp[5][5] = {
        {0,1,0,0,0},
        {0,1,0,1,0},
        {0,0,0,1,0},
        {1,1,0,0,0},
        {0,0,0,1,0}
    };

    for(int i=0;i<n;i++)
        for(int j=0;j<n;j++)
            maze[i][j] = temp[i][j];
}

void printMaze()
{
    for(int i=0;i<n;i++)
    {
        for(int j=0;j<n;j++)
            cout<<maze[i][j]<<" ";
        cout<<endl;
    }
}

int main()
{
    loadMaze();

    cout<<"Maze:"<<endl;
    printMaze();

    int choice;

    cout<<"\nChoose Algorithm\n";
    cout<<"1 BFS\n";
    cout<<"2 DFS\n";
    cout<<"3 Backtracking\n";

    cin>>choice;

    if(choice==1)
        BFS(maze,n);

    if(choice==2)
        DFS(maze,n);

    if(choice==3)
        solveMazeBacktracking(maze,n);

}
