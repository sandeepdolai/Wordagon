-- One anonymous player per browser. Only the generated alias is displayed.
CREATE TABLE IF NOT EXISTS attempts (
  week INTEGER NOT NULL,
  player TEXT NOT NULL,
  day INTEGER NOT NULL,
  word INTEGER NOT NULL,
  earned INTEGER NOT NULL CHECK(earned IN (0,10)),
  PRIMARY KEY (week, player, day, word)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS standings (
  week INTEGER NOT NULL,
  player TEXT NOT NULL,
  alias TEXT NOT NULL,
  xp INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (week, player)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS weekly_order ON standings(week, xp DESC, alias);
CREATE TRIGGER IF NOT EXISTS credit_word AFTER INSERT ON attempts
WHEN NEW.earned > 0 BEGIN
  UPDATE standings SET xp=xp+NEW.earned WHERE week=NEW.week AND player=NEW.player;
END;
