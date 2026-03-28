import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useMatch } from "../context/MatchContext";
import Leaderboard from "../components/Leaderboard";

export default function LobbyPage() {
  const { username, logout } = useAuth();
  const { findRandomMatch, createNewMatch, joinMatchById, searching } = useMatch();
  const navigate = useNavigate();

  const [timedMode, setTimedMode] = useState(false);
  const [joinCode, setJoinCode] = useState("");
  const [createdMatchId, setCreatedMatchId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);

  const handleFindMatch = async () => {
    try {
      setError("");
      await findRandomMatch(timedMode);
      navigate("/game");
    } catch {
      setError("Failed to find match");
    }
  };

  const handleCreateRoom = async () => {
    try {
      setError("");
      setCreating(true);
      const matchId = await createNewMatch(timedMode);
      setCreatedMatchId(matchId);
    } catch {
      setError("Failed to create room");
    } finally {
      setCreating(false);
    }
  };

  const handleJoinRoom = async () => {
    const code = joinCode.trim();
    if (!code) {
      setError("Please enter a match ID");
      return;
    }
    try {
      setError("");
      await joinMatchById(code);
      navigate("/game");
    } catch {
      setError("Failed to join room. Check the match ID.");
    }
  };

  const handleCopyMatchId = () => {
    if (createdMatchId) {
      navigator.clipboard.writeText(createdMatchId);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-6">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">
              TicTac <span className="text-cyan-400">Arena</span>
            </h1>
            <p className="text-sm text-slate-400">
              Welcome, <span className="text-cyan-300">{username}</span>
            </p>
          </div>
          <button
            onClick={logout}
            className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Game Mode Toggle */}
        <div className="flex items-center justify-between bg-slate-800/60 rounded-xl px-4 py-3 mb-4">
          <span className="text-sm text-slate-300">Timed Mode (30s/turn)</span>
          <button
            onClick={() => setTimedMode(!timedMode)}
            className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${
              timedMode ? "bg-cyan-500" : "bg-slate-600"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-200 ${
                timedMode ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Actions */}
        <div className="space-y-3 mb-6">
          <button
            onClick={handleFindMatch}
            disabled={searching || !!createdMatchId}
            className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600
              text-white font-semibold rounded-xl transition-colors text-lg
              disabled:cursor-not-allowed"
          >
            {searching ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Finding a random player...
              </span>
            ) : (
              "Find Random Match"
            )}
          </button>

          {!createdMatchId ? (
            <button
              onClick={handleCreateRoom}
              disabled={creating || searching}
              className="w-full py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800
                text-white font-semibold rounded-xl transition-colors
                disabled:cursor-not-allowed border border-slate-600"
            >
              {creating ? "Creating..." : "Create Room"}
            </button>
          ) : (
            <div className="bg-slate-800 rounded-xl p-4 border border-slate-600">
              <p className="text-sm text-slate-400 mb-2">Share this code with your friend:</p>
              <div className="flex gap-2">
                <input
                  readOnly
                  value={createdMatchId}
                  className="flex-1 px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg
                    text-white text-xs font-mono"
                />
                <button
                  onClick={handleCopyMatchId}
                  className="px-3 py-2 bg-cyan-500 hover:bg-cyan-400 rounded-lg text-white text-sm transition-colors"
                >
                  Copy
                </button>
              </div>
              <p className="text-xs text-slate-500 mt-2 animate-pulse">
                Waiting for opponent to join...
              </p>
              <button
                onClick={() => navigate("/game")}
                className="w-full mt-2 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-white text-sm transition-colors"
              >
                Go to Game
              </button>
            </div>
          )}

          {/* Join Room */}
          <div className="flex gap-2">
            <input
              type="text"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              placeholder="Enter match ID to join..."
              className="flex-1 px-3 py-3 bg-slate-800 border border-slate-600 rounded-xl
                text-white placeholder-slate-500 text-sm focus:outline-none
                focus:border-cyan-400 transition-colors"
            />
            <button
              onClick={handleJoinRoom}
              disabled={searching}
              className="px-5 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl
                transition-colors font-medium border border-slate-600"
            >
              Join
            </button>
          </div>
        </div>

        {error && (
          <p className="text-red-400 text-sm mb-4 text-center">{error}</p>
        )}

        {/* Leaderboard */}
        <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/50">
          <Leaderboard />
        </div>
      </div>
    </div>
  );
}
