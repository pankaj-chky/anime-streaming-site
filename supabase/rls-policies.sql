-- Enable RLS on all tables
ALTER TABLE content ENABLE ROW LEVEL SECURITY;
ALTER TABLE seasons ENABLE ROW LEVEL SECURITY;
ALTER TABLE episodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE movie_parts ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE related_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE collection_items ENABLE ROW LEVEL SECURITY;

-- PUBLIC: Read published content
CREATE POLICY "Public can read published content" ON content
  FOR SELECT USING (status = 'published');

-- PUBLIC: Read seasons for published content
CREATE POLICY "Public can read seasons for published content" ON seasons
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM content WHERE content.id = seasons.content_id AND content.status = 'published')
  );

-- PUBLIC: Read episodes for published content
CREATE POLICY "Public can read episodes for published content" ON episodes
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM seasons
      JOIN content ON content.id = seasons.content_id
      WHERE seasons.id = episodes.season_id AND content.status = 'published'
    )
  );

-- PUBLIC: Read video sources for published content
CREATE POLICY "Public can read active video sources" ON video_sources
  FOR SELECT USING (active = true);

-- PUBLIC: Read tags
CREATE POLICY "Public can read tags" ON tags FOR SELECT USING (true);

-- PUBLIC: Read content_tags for published content
CREATE POLICY "Public can read content_tags for published content" ON content_tags
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM content WHERE content.id = content_tags.content_id AND content.status = 'published')
  );

-- PUBLIC: Read related content for published content
CREATE POLICY "Public can read related content" ON related_content
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM content WHERE content.id = related_content.content_id AND content.status = 'published')
  );

-- PUBLIC: Read published collections
CREATE POLICY "Public can read published collections" ON collections
  FOR SELECT USING (published = true);

-- PUBLIC: Read collection items for published collections
CREATE POLICY "Public can read collection items for published collections" ON collection_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM collections WHERE collections.id = collection_items.collection_id AND collections.published = true)
  );

-- ADMIN: All operations for authenticated admins
-- Admin check: auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
CREATE POLICY "Admins can manage content" ON content
  FOR ALL USING (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

CREATE POLICY "Admins can manage seasons" ON seasons
  FOR ALL USING (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

CREATE POLICY "Admins can manage episodes" ON episodes
  FOR ALL USING (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

CREATE POLICY "Admins can manage movie_parts" ON movie_parts
  FOR ALL USING (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

CREATE POLICY "Admins can manage video_sources" ON video_sources
  FOR ALL USING (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

CREATE POLICY "Admins can manage tags" ON tags
  FOR ALL USING (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

CREATE POLICY "Admins can manage content_tags" ON content_tags
  FOR ALL USING (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

CREATE POLICY "Admins can manage related_content" ON related_content
  FOR ALL USING (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

CREATE POLICY "Admins can manage collections" ON collections
  FOR ALL USING (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

CREATE POLICY "Admins can manage collection_items" ON collection_items
  FOR ALL USING (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');
