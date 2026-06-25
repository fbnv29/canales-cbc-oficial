CREATE TABLE "channels" (
	"id" text PRIMARY KEY,
	"channel_number" integer NOT NULL,
	"type" text NOT NULL,
	"name" text NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"category" text DEFAULT 'default' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
