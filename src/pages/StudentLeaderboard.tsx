import { motion, AnimatePresence } from "framer-motion";
import { StudentSidebar } from "@/components/StudentSidebar";
import { StudentHeader } from "@/components/StudentHeader";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Trophy,
  Medal,
  Award,
  TrendingUp,
  Crown,
  Filter,
  Star,
  Calendar,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  tests: number;
  avgScore: number;
  trend: "up" | "down" | "same";
  change: number;
  badge?: string;
}

export default function StudentLeaderboard() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"all" | "week" | "month">("all");
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch leaderboard data (when test results are available)
    const fetchLeaderboard = async () => {
      try {
        // TODO: Fetch from test_results collection and aggregate scores by user
        // For now, show empty state since test results aren't being tracked yet
        setLeaderboardData([]);
      } catch (err) {
        console.error("Failed to fetch leaderboard:", err);
        setLeaderboardData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [filter]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500 animate-bounce" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-orange-600" />;
      default:
        return <span className="text-2xl font-bold text-muted-foreground">{rank}</span>;
    }
  };

  const getTrendIcon = (trend: string, change: number) => {
    if (trend === "same") return null;
    return (
      <motion.div
        animate={{ y: trend === "up" ? [-2, 2, -2] : [2, -2, 2] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className={`flex items-center gap-1 ${
          trend === "up" ? "text-green-500" : "text-red-500"
        }`}
      >
        <TrendingUp
          className={`w-4 h-4 ${trend === "down" ? "rotate-180" : ""}`}
        />
        <span className="text-xs font-bold">
          {change > 0 ? "+" : ""}
          {change}
        </span>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-background flex">
      <StudentSidebar />
      <StudentHeader />

      <div className="flex-1 ml-20 transition-all duration-300">
        <main className="container mx-auto px-4 py-8 mt-20">
          {/* Top 3 Podium */}
          {leaderboardData.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <div className="flex items-end justify-center gap-8 mb-8">
                {/* 2nd Place */}
                {leaderboardData.length >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="relative"
                  >
                    <GlassCard glow className="w-48 h-56 flex flex-col items-center justify-end p-6 relative overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-gray-400/20 to-transparent"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      />
                      <Avatar className="w-20 h-20 mb-3 relative z-10 border-4 border-gray-400">
                        <AvatarFallback className="text-2xl bg-gradient-to-br from-gray-400 to-gray-600">
                          {leaderboardData[1].name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <h3 className="font-bold text-center mb-1 relative z-10">
                        {leaderboardData[1].name}
                      </h3>
                      <p className="text-2xl font-bold text-gradient relative z-10">
                        {leaderboardData[1].score}
                      </p>
                      <Badge className="mt-2 bg-gray-400/20 text-gray-300 relative z-10">
                        2nd Place
                      </Badge>
                    </GlassCard>
                  </motion.div>
                )}

                {/* 1st Place */}
                {leaderboardData.length >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="relative"
                  >
                    <motion.div
                      animate={{
                        y: [0, -10, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <GlassCard glow className="w-56 h-72 flex flex-col items-center justify-end p-6 relative overflow-hidden">
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-br from-yellow-500/30 via-orange-500/20 to-transparent"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        />
                        <Crown className="absolute top-4 w-12 h-12 text-yellow-500 animate-pulse" />
                        <Avatar className="w-24 h-24 mb-3 relative z-10 border-4 border-yellow-500 shadow-lg shadow-yellow-500/50">
                          <AvatarFallback className="text-3xl bg-gradient-to-br from-yellow-500 to-orange-600">
                            {leaderboardData[0].name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <h3 className="font-bold text-center mb-1 relative z-10">
                          {leaderboardData[0].name}
                        </h3>
                        <p className="text-3xl font-bold text-gradient relative z-10">
                          {leaderboardData[0].score}
                        </p>
                        <Badge className="mt-2 bg-yellow-500/20 text-yellow-500 relative z-10">
                          👑 Champion
                        </Badge>
                      </GlassCard>
                    </motion.div>
                  </motion.div>
                )}

                {/* 3rd Place */}
                {leaderboardData.length >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="relative"
                  >
                    <GlassCard glow className="w-48 h-52 flex flex-col items-center justify-end p-6 relative overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-transparent"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      />
                      <Avatar className="w-20 h-20 mb-3 relative z-10 border-4 border-orange-600">
                        <AvatarFallback className="text-2xl bg-gradient-to-br from-orange-600 to-orange-800">
                          {leaderboardData[2].name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <h3 className="font-bold text-center mb-1 relative z-10">
                        {leaderboardData[2].name}
                      </h3>
                      <p className="text-2xl font-bold text-gradient relative z-10">
                        {leaderboardData[2].score}
                      </p>
                      <Badge className="mt-2 bg-orange-600/20 text-orange-400 relative z-10">
                        3rd Place
                      </Badge>
                    </GlassCard>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12 flex items-center justify-center h-80"
            >
              <GlassCard className="p-8 text-center max-w-md">
                <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Rankings Yet</h3>
                <p className="text-sm text-muted-foreground">
                  Complete tests to start building the leaderboard!
                </p>
              </GlassCard>
            </motion.div>
          )}

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-between mb-6"
          >
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <Trophy className="w-6 h-6 text-primary" />
              Full Rankings
            </h3>
            <div className="flex gap-2">
              <Button
                variant={filter === "all" ? "default" : "outline"}
                onClick={() => setFilter("all")}
                className="glass"
              >
                All Time
              </Button>
              <Button
                variant={filter === "week" ? "default" : "outline"}
                onClick={() => setFilter("week")}
                className="glass"
              >
                This Week
              </Button>
              <Button
                variant={filter === "month" ? "default" : "outline"}
                onClick={() => setFilter("month")}
                className="glass"
              >
                This Month
              </Button>
            </div>
          </motion.div>

          {/* Leaderboard Table */}
          <GlassCard glow>
            {leaderboardData.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-12 text-center"
              >
                <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  The leaderboard will populate as students complete tests
                </p>
              </motion.div>
            ) : (
              <div className="space-y-2">
                <AnimatePresence>
                  {leaderboardData.map((entry, index) => (
                    <motion.div
                      key={entry.rank}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      transition={{ delay: 0.05 * index }}
                      whileHover={{ scale: 1.02, x: 10 }}
                      className={`p-4 rounded-xl glass-strong flex items-center gap-4 cursor-pointer hover:glow transition-all duration-300 ${
                        entry.name === "You" ? "border-2 border-primary shadow-lg shadow-primary/30" : ""
                      }`}
                    >
                      {/* Rank */}
                      <div className="w-16 flex items-center justify-center">
                        {getRankIcon(entry.rank)}
                      </div>

                      {/* Avatar */}
                      <Avatar className={`w-12 h-12 ${entry.name === "You" ? "border-2 border-primary" : ""}`}>
                        <AvatarFallback className="bg-gradient-to-br from-primary to-accent">
                          {entry.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>

                      {/* Name & Badge */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-lg">
                            {entry.name}
                            {entry.name === "You" && (
                              <span className="ml-2 text-xs text-primary">(You)</span>
                            )}
                          </h4>
                          {entry.badge && <span className="text-xl">{entry.badge}</span>}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {entry.tests} tests • {entry.avgScore}% average
                        </p>
                      </div>

                      {/* Score */}
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gradient">{entry.score}</p>
                        <p className="text-xs text-muted-foreground">points</p>
                      </div>

                      {/* Trend */}
                      <div className="w-16 flex items-center justify-center">
                        {getTrendIcon(entry.trend, entry.change)}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </GlassCard>
        </main>
      </div>
    </div>
  );
}
