import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Loader2, Youtube, Play, Eye, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  url: string;
  viewCount: string | number;
  publishedAt: string;
}

const SUPABASE_URL = "https://hxdvbrbwdmgtmlvnceco.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh4ZHZicmJ3ZG1ndG1sdm5jZWNvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg4MzE5NjIsImV4cCI6MjA4NDQwNzk2Mn0.s9MZS3BbaAnaKACNeRIFkJK4FF_v_fy-JTw8TKpN2io";

const PAGE_SIZE = 6;

function formatViews(count: string | number) {
  const num = Number(count);
  if (Number.isNaN(num)) return String(count);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export function Media() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(`${SUPABASE_URL}/functions/v1/fetch-youtube-videos`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ channelHandle: "newa-pasa" }),
        });
        if (!res.ok) throw new Error("Failed to fetch videos");
        const data = await res.json();
        if (active) {
          if (data?.success && Array.isArray(data.videos)) {
            setVideos(data.videos);
          } else {
            throw new Error(data?.error || "Failed to fetch videos");
          }
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load videos");
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const latest = videos[0];
  const rest = videos.slice(1);
  const visible = rest.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < rest.length;

  return (
    <section id="media" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              YouTube Channel
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
              Latest Videos
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Documentaries, cultural content, and stories from the Newa Pasa channel.
            </p>
          </motion.div>

          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-primary animate-spin mb-4" />
              <p className="text-muted-foreground">Loading videos...</p>
            </div>
          )}

          {error && !loading && (
            <div className="text-center py-20">
              <Youtube className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">{error}</p>
              <Button
                variant="outline"
                onClick={() => window.open("https://www.youtube.com/@newa-pasa", "_blank")}
              >
                Visit Channel
              </Button>
            </div>
          )}

          {!loading && !error && latest && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-12"
            >
              <a
                href={latest.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="relative group bg-card rounded-2xl overflow-hidden border border-border">
                  <div className="grid lg:grid-cols-2">
                    <div className="relative aspect-video lg:aspect-auto overflow-hidden">
                      <img
                        src={latest.thumbnail}
                        alt={latest.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-charcoal/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="w-16 h-16 bg-primary rounded-full flex items-center justify-center cursor-pointer"
                        >
                          <Play className="w-6 h-6 text-primary-foreground ml-1" />
                        </motion.div>
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-semibold">
                          Latest
                        </span>
                      </div>
                    </div>

                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-2 text-primary text-sm font-medium mb-2">
                        <Youtube className="w-4 h-4" />
                        YouTube
                      </div>
                      <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4 line-clamp-2">
                        {latest.title}
                      </h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed line-clamp-3">
                        {latest.description}
                      </p>
                      <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                        <span className="flex items-center gap-2">
                          <Eye className="w-4 h-4" />
                          {formatViews(latest.viewCount)} views
                        </span>
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {formatDate(latest.publishedAt)}
                        </span>
                      </div>
                      <Button className="w-fit bg-gradient-hero text-primary-foreground gap-2">
                        <Play className="w-4 h-4" />
                        Watch Video
                      </Button>
                    </div>
                  </div>
                </div>
              </a>
            </motion.div>
          )}

          {!loading && !error && visible.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visible.map((video, idx) => (
                <motion.a
                  key={video.id}
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                  className="group bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-charcoal/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-12 h-12 bg-primary rounded-full flex items-center justify-center cursor-pointer"
                      >
                        <Play className="w-5 h-5 text-primary-foreground ml-0.5" />
                      </motion.div>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2 line-clamp-2">
                      {video.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {video.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {formatViews(video.viewCount)}
                      </span>
                      <span>{formatDate(video.publishedAt)}</span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          )}

          {!loading && !error && hasMore && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-center mt-8"
            >
              <Button
                variant="outline"
                size="lg"
                onClick={() => setPage((p) => p + 1)}
                className="gap-2"
              >
                Load More Videos
              </Button>
            </motion.div>
          )}

          {!loading && !error && videos.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-center mt-12"
            >
              <Button
                variant="outline"
                size="lg"
                className="gap-2"
                onClick={() =>
                  window.open("https://www.youtube.com/@newa-pasa", "_blank")
                }
              >
                <Youtube className="w-5 h-5" />
                View All Videos on YouTube
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
