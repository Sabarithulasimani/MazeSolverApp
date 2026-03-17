#include <iostream>
#include <stack>
#include "dfs.h"

using namespace std;

struct Node
{
    int x;
    int y;
};

void DFS(int maze[10][10], int n)
{
    bool visited[10][10]={false};

    stack<Node> st;

    st.push({0,0});

    int dx[4]={1,-1,0,0};
    int dy[4]={0,0,1,-1};

    while(!st.empty())
    {
        Node cur=st.top();
        st.pop();

        if(visited[cur.x][cur.y])
            continue;

        visited[cur.x][cur.y]=true;

        cout<<"Visit "<<cur.x<<" "<<cur.y<<endl;

        if(cur.x==n-1 && cur.y==n-1)
        {
            cout<<"Goal reached"<<endl;
            return;
        }

        for(int i=0;i<4;i++)
        {
            int nx=cur.x+dx[i];
            int ny=cur.y+dy[i];

            if(nx>=0 && ny>=0 && nx<n && ny<n)
            {
                if(maze[nx][ny]==0)
                    st.push({nx,ny});
            }
        }
    }

}
