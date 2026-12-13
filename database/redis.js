
import Redis from "ioredis";

const isCluster = process.env.REDIS_CLUSTER === "true";

const redis = isCluster
  ? new Redis.Cluster(
      [
        {
          host: process.env.REDIS_HOST || "127.0.0.1",
          port: Number(process.env.REDIS_PORT) || 7000,
        },
      ]
    )
  : new Redis({
      host: process.env.REDIS_HOST || "127.0.0.1",
      port: Number(process.env.REDIS_PORT) || 6379,
      password: process.env.REDIS_PASSWORD || undefined,
      maxRetriesPerRequest: 3,
    });

redis.on("ready", () => {
  if (isCluster) {
    console.log(
      `[redis] cluster ready. Total nodes ${redis.nodes().length} (masters: ${redis.nodes("master").length}, replicas: ${redis.nodes("slave").length})`
    );
  } else {
    console.log("[redis] standalone ready.");
  }
});

redis.on("error", (err) => {
  console.error("Redis Error:", err.message);
});

export { redis };
