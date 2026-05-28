-- 初始化数据库扩展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- 初始 schema 会在后续 Phase 中通过 Nest.js migration 创建
