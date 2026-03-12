import Logout from "../../auth/components/Logout";
import { useAuth } from "../../auth/hooks/useAuth";
import FaceExpression from "../../expression/components/FaceExpression";
import Player from "../components/Player";
import { useSong } from "../hooks/useSong";

const Home = () => {
  const { user } = useAuth();
  const { handleGetSong } = useSong();
  return (
    <>
      <main>
        <div>
          <h1>Welcome {user?.username || "User"}, to the Home Page.</h1>
          <Logout />
          <FaceExpression
            onClick={(expression) => {
              handleGetSong({ mood: expression });
            }}
          />
          <Player />
        </div>
      </main>
    </>
  );
};

export default Home;
