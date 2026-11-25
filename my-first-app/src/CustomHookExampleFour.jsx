import React from 'react';
import useFetchHook from './useFetchHook';

const USERSURL = "https://jsonplaceholder.typicode.com/users";
const POSTSURL = "https://jsonplaceholder.typicode.com/posts";

const CustomHookExampleFour = () => {
  const [usersData, usersLoading, usersIsError] = useFetchHook(USERSURL);
  const [postsData, postsLoading, postsIsError] = useFetchHook(POSTSURL);

  return (
    <div>
      <h1>CustomHookExampleFour</h1>

      {/* Users Section */}
      <h3>Users</h3>
      {usersLoading ? (
        <h3 style={{ color: "blue", textAlign: "center" }}>Loading Users...</h3>
      ) : usersIsError ? (
        <h3 style={{ color: "red", textAlign: "center" }}>
          Something went wrong with Users!
        </h3>
      ) : (
        <ul>
          {usersData.map((eachUser) => (
            <li key={eachUser.id}>{eachUser.name}</li>
          ))}
        </ul>
      )}

      {/* Posts Section */}
      <h3>Posts</h3>
      {postsLoading ? (
        <h3 style={{ color: "blue", textAlign: "center" }}>Loading Posts...</h3>
      ) : postsIsError ? (
        <h3 style={{ color: "red", textAlign: "center" }}>
          Something went wrong with Posts!
        </h3>
      ) : (
        <ul>
          {postsData.map((eachPost) => (
            <li key={eachPost.id}>{eachPost.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CustomHookExampleFour;
