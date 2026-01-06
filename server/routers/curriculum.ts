import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import {
  getAllUnits,
  getUnitById,
  getLessonsByUnit,
  getLessonById,
  getVocabularyByLesson,
  getExercisesByLesson,
  getExerciseById,
  getUserProgress,
  getUserAllProgress,
  updateUserProgress,
  saveExerciseResult,
  getUserExerciseResults,
} from "../db";

export const curriculumRouter = router({
  // Get all curriculum units
  getAllUnits: publicProcedure.query(async () => {
    const allUnits = await getAllUnits();
    return allUnits.map(unit => ({
      id: unit.unitId,
      titleAr: unit.titleAr,
      titleRu: unit.titleRu,
      descriptionAr: unit.descriptionAr,
      order: unit.orderNum,
    }));
  }),

  // Get unit details with lessons
  getUnit: publicProcedure
    .input(z.object({ unitId: z.string() }))
    .query(async ({ input }) => {
      const unit = await getUnitById(input.unitId);
      if (!unit) return null;

      const unitLessons = await getLessonsByUnit(input.unitId);
      
      return {
        id: unit.unitId,
        titleAr: unit.titleAr,
        titleRu: unit.titleRu,
        descriptionAr: unit.descriptionAr,
        order: unit.orderNum,
        lessons: unitLessons.map(lesson => ({
          id: lesson.lessonId,
          titleAr: lesson.titleAr,
          titleRu: lesson.titleRu,
          contentType: lesson.contentType,
          order: lesson.orderNum,
        })),
      };
    }),

  // Get lesson details with vocabulary and exercises
  getLesson: publicProcedure
    .input(z.object({ lessonId: z.string() }))
    .query(async ({ input }) => {
      const lesson = await getLessonById(input.lessonId);
      if (!lesson) return null;

      const vocab = await getVocabularyByLesson(input.lessonId);
      const exerciseList = await getExercisesByLesson(input.lessonId);

      return {
        id: lesson.lessonId,
        unitId: lesson.unitId,
        titleAr: lesson.titleAr,
        titleRu: lesson.titleRu,
        contentType: lesson.contentType,
        order: lesson.orderNum,
        vocabulary: vocab.map(v => ({
          id: v.id,
          russian: v.russian,
          transliteration: v.transliteration,
          arabicTranslation: v.arabicTranslation,
          audioUrl: v.audioUrl,
          imageUrl: v.imageUrl,
        })),
        exercises: exerciseList.map(e => ({
          id: e.exerciseId,
          type: e.exerciseType,
          titleAr: e.titleAr,
          descriptionAr: e.descriptionAr,
          order: e.orderNum,
        })),
      };
    }),

  // Get exercise details
  getExercise: publicProcedure
    .input(z.object({ exerciseId: z.string() }))
    .query(async ({ input }) => {
      const exercise = await getExerciseById(input.exerciseId);
      if (!exercise) return null;

      let content;
      try {
        content = JSON.parse(exercise.contentJson);
      } catch {
        content = {};
      }

      return {
        id: exercise.exerciseId,
        lessonId: exercise.lessonId,
        type: exercise.exerciseType,
        titleAr: exercise.titleAr,
        descriptionAr: exercise.descriptionAr,
        content,
      };
    }),

  // Get user progress for a lesson
  getUserProgress: protectedProcedure
    .input(z.object({ lessonId: z.string() }))
    .query(async ({ ctx, input }) => {
      const progress = await getUserProgress(ctx.user.id, input.lessonId);
      if (!progress) {
        return {
          completed: false,
          progressPercentage: 0,
          completedAt: null,
        };
      }

      return {
        completed: progress.completed === 1,
        progressPercentage: progress.progressPercentage,
        completedAt: progress.completedAt,
      };
    }),

  // Get all user progress
  getAllUserProgress: protectedProcedure.query(async ({ ctx }) => {
    const allProgress = await getUserAllProgress(ctx.user.id);
    return allProgress.map(p => ({
      lessonId: p.lessonId,
      completed: p.completed === 1,
      progressPercentage: p.progressPercentage,
      completedAt: p.completedAt,
    }));
  }),

  // Update lesson progress
  updateProgress: protectedProcedure
    .input(z.object({
      lessonId: z.string(),
      progressPercentage: z.number().min(0).max(100),
      completed: z.boolean(),
    }))
    .mutation(async ({ ctx, input }) => {
      await updateUserProgress(
        ctx.user.id,
        input.lessonId,
        input.progressPercentage,
        input.completed
      );
      return { success: true };
    }),

  // Submit exercise result
  submitExercise: protectedProcedure
    .input(z.object({
      exerciseId: z.string(),
      score: z.number().min(0),
      totalPoints: z.number().min(1),
    }))
    .mutation(async ({ ctx, input }) => {
      await saveExerciseResult(
        ctx.user.id,
        input.exerciseId,
        input.score,
        input.totalPoints
      );
      return { success: true };
    }),

  // Get user exercise results
  getExerciseResults: protectedProcedure
    .input(z.object({ exerciseId: z.string() }))
    .query(async ({ ctx, input }) => {
      const results = await getUserExerciseResults(ctx.user.id, input.exerciseId);
      return results.map(r => ({
        score: r.score,
        totalPoints: r.totalPoints,
        attempts: r.attempts,
        completedAt: r.completedAt,
      }));
    }),
});
