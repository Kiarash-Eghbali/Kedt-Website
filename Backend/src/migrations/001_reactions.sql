-- KEDT shared reaction and view storage (Neon PostgreSQL)
CREATE TABLE IF NOT EXISTS reactions (
    id BIGSERIAL PRIMARY KEY,
    type TEXT NOT NULL CHECK (type IN ('view', 'like', 'dislike')),
    visitor_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- A visitor is counted once for views and can cast only one vote (like OR dislike).
CREATE UNIQUE INDEX IF NOT EXISTS reactions_unique_viewer_view
    ON reactions (visitor_hash)
    WHERE type = 'view';

CREATE UNIQUE INDEX IF NOT EXISTS reactions_unique_viewer_vote
    ON reactions (visitor_hash)
    WHERE type IN ('like', 'dislike');
