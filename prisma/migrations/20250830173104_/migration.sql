-- AlterTable
ALTER TABLE "public"."users" ADD COLUMN     "isTwoStepEnable" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "public"."two_step_token" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "two_step_token_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."two_step_confirmation" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "two_step_confirmation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "two_step_token_identifier_token_key" ON "public"."two_step_token"("identifier", "token");

-- CreateIndex
CREATE UNIQUE INDEX "two_step_confirmation_userId_key" ON "public"."two_step_confirmation"("userId");

-- AddForeignKey
ALTER TABLE "public"."two_step_confirmation" ADD CONSTRAINT "two_step_confirmation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
