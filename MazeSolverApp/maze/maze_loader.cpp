#include <iostream>
#include <fstream>
#include "maze_loader.h"

using namespace std;

void loadMazeFromFile(const char* filename, int maze[10][10], int &n)
{
    ifstream file(filename);

    if(!file)
    {
        cout<<"Error opening maze file"<<endl;
        return;
    }

    file >> n;

    for(int i=0;i<n;i++)
    {
        for(int j=0;j<n;j++)
        {
            file >> maze[i][j];
        }
    }

    file.close();

    cout<<"Maze Loaded Successfully\n";
}