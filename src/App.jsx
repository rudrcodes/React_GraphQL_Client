import { use, useEffect, useState } from "react";
import "./App.css";
import { useQuery, useMutation } from "@apollo/client/react";
import { gql } from "@apollo/client";

const GET_USERS = gql`
  query GETUSERS {
    getUsers {
      id
      name
      age
      isMarried
    }
  }
`;
const GET_USERS_BY_ID = gql`
  query GETUSERSBYID($id: ID!) {
    getUserById(id: $id) {
      id
      name
      age
      isMarried
    }
  }
`;

const CREATE_USER = gql`
  mutation CreateUserMutation(
    $name: String!
    $age: Int!
    $isMarried: Boolean!
  ) {
    createUser(name: $name, age: $age, isMarried: $isMarried) {
      id
      name
      age
      isMarried
    }
  }
`;

function App() {
  const [ipID, setIpID] = useState("");

  const { loading, data, error } = useQuery(GET_USERS);

  const {
    loading: loading2,
    data: userByIdData,
    error: error2,
  } = useQuery(GET_USERS_BY_ID, {
    variables: {
      id: ipID,
    },
  });

  const [createUserFunc] = useMutation(CREATE_USER);

  const [userList, setUserList] = useState([]);
  const [err, setErr] = useState("");
  const [newUserData, setNewUserData] = useState({
    name: null,
    age: null,
    isMarried: false,
  });

  useEffect(() => {
    if (!loading) {
      setUserList(data.getUsers);
    }
  }, [loading]);

  return (
    <div>
      Users
      <br />
      {data?.getUsers?.map((el) => {
        return (
          <div
            style={{
              border: "3px solid white",
              margin: "10px",
              borderRadius: "10px",
            }}
          >
            <p>id : {el.id}</p>
            <p>Name : {el.name}</p>
            <p>age : {el.age}</p>
            <p>isMarried : {el.isMarried}</p>
          </div>
        );
      })}
      <br />
      <hr
        style={{
          borderColor: "red",
        }}
      />
      <h1>Get User By Id</h1>
      <input
        placeholder="Enter id to fetch user "
        value={ipID}
        onChange={(e) => {
          setIpID(e.target.value);
        }}
      />
      {loading2
        ? "Loading..."
        : userByIdData &&
          userByIdData.getUserById && (
            <div>
              <p>Name : {userByIdData.getUserById.name}</p>
              <p>id : {userByIdData.getUserById.id}</p>
              <p>age : {userByIdData.getUserById.age}</p>
              <p>isMarried : {userByIdData.getUserById.isMarried}</p>
            </div>
          )}
      <br />
      <hr
        style={{
          borderColor: "red",
        }}
      />
      <h1>User Creation Form</h1>
      <form
        onSubmit={(e) => {
          if (!newUserData.name || !newUserData.age) {
            return alert("Enter details");
          }
          createUserFunc({
            variables: {
              name: newUserData.name,
              age: Number(newUserData.age),
              isMarried: Boolean(newUserData.isMarried),
            },
          });
        }}
      >
        <input
          type="text"
          placeholder="Enter name"
          value={newUserData.name}
          onChange={(e) => {
            setNewUserData((prev) => ({ ...prev, name: e.target.value }));
          }}
        />
        <br />
        <input
          type="number"
          placeholder="Enter name"
          value={newUserData.age}
          onChange={(e) => {
            setNewUserData((prev) => ({ ...prev, age: e.target.value }));
          }}
        />
        <br />
        <label>IsMarried : </label>
        <br />
        <label>Yes</label>
        <input
          type="radio"
          name="isMarried"
          value={newUserData.name}
          onChange={(e) => {
            setNewUserData((prev) => ({ ...prev, isMarried: true }));
          }}
        />
        <br />

        <label>No</label>

        <input
          type="radio"
          name="isMarried"
          value={newUserData.name}
          onChange={(e) => {
            setNewUserData((prev) => ({ ...prev, isMarried: false }));
          }}
        />
        <br />
        <button type="submit">Create</button>
      </form>
    </div>
  );
}

export default App;
