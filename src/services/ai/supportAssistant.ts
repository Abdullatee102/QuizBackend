/**
 * AI Support Assistant Service Abstraction
 * Brain Buzz Intelligent Support
 */

import { geminiClient } from './geminiClient.js';
import {
  SUPPORT_ASSISTANT_SYSTEM_INSTRUCTION,
  buildSupportAssistantPrompt,
} from './prompts.js';
import type { SupportAssistantInput, SupportAssistantOutput } from './types.js';
import logger from '../../config/logger.js';

export interface SupportTriageRequest {
  subject: string;
  category: string;
  initialMessage: string;
}

export interface SupportTriageResult {
  suggestedCategory: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  automatedReply?: string;
}

export class SupportAssistantAI {
  async triageRequest(request: SupportTriageRequest): Promise<SupportTriageResult> {
    const text = `${request.subject} ${request.initialMessage}`.toLowerCase();
    const isUrgent =
      text.includes('urgent') ||
      text.includes('exam in') ||
      text.includes('locked out') ||
      text.includes('banned');

    return {
      suggestedCategory: request.category || 'general',
      priority: isUrgent ? 'high' : 'medium',
      automatedReply:
        'Thank you for reaching out to Brain Buzz Support. Our AI assistant is reviewing your ticket and support staff are on standby.',
    };
  }

  async generateSupportResponse(
    input: string | SupportAssistantInput
  ): Promise<SupportAssistantOutput> {
    const normalizedInput: SupportAssistantInput =
      typeof input === 'string' ? { userMessage: input } : input;
    const message = (normalizedInput.userMessage || '').trim();
    const lower = message.toLowerCase();

    // =========================================================================
    // STEP 1: If Gemini AI is active and configured, query Gemini with full context
    // =========================================================================
    if (geminiClient.isAvailable()) {
      try {
        const geminiResult = await geminiClient.generateStructuredContent<{
          answer: string;
          needsHumanSupport: boolean;
          suggestedAction?: string | null;
        }>({
          systemInstruction: SUPPORT_ASSISTANT_SYSTEM_INSTRUCTION,
          prompt: buildSupportAssistantPrompt(normalizedInput),
          featureName: 'SupportAssistant',
          responseSchema: {
            type: 'object',
            properties: {
              answer: { type: 'string' },
              needsHumanSupport: { type: 'boolean' },
              suggestedAction: { type: 'string', nullable: true },
            },
            required: ['answer', 'needsHumanSupport'],
          },
        });

        if (geminiResult.success && geminiResult.data?.answer) {
          const needsHuman = Boolean(geminiResult.data.needsHumanSupport);
          return {
            answer: geminiResult.data.answer.trim(),
            needsHumanSupport: needsHuman,
            suggestedAction:
              geminiResult.data.suggestedAction ||
              (needsHuman ? 'escalate_to_admin' : 'continue_chat'),
            status: 'success',
          };
        }

        logger.warn(
          `[SUPPORT AI] Gemini response failed (${geminiResult.error}), falling back to deterministic knowledge base.`
        );
      } catch (err: any) {
        logger.error(`[SUPPORT AI] Gemini call exception: ${err?.message || err}`);
      }
    }

    // =========================================================================
    // STEP 2: Grounded Deterministic Knowledge Base (Fallback & Strict Safety)
    // =========================================================================

    // A. Friendly conversational greetings — DO NOT escalate to admin!
    const isGreeting =
      /^(hi|hey|hello|good\s*(morning|afternoon|evening|day)|greetings|yo|sup)(\s+.*)?$/i.test(
        lower
      ) ||
      lower === 'hi' ||
      lower === 'hey' ||
      lower === 'hello';

    if (isGreeting) {
      return {
        answer:
          'Hello! I am your Brain Buzz Support Assistant. How can I assist you today with your courses, practice quizzes, quiz reviews, achievements, or account settings?',
        needsHumanSupport: false,
        suggestedAction: 'continue_chat',
        status: 'success',
      };
    }

    // B. Explicit escalation triggers requiring human administration (ONLY Urgent / Sanctions / Financial / Abuse)
    const requiresEscalation =
      lower.includes('suspended') ||
      lower.includes('disabled account') ||
      lower.includes('account disabled') ||
      lower.includes('banned') ||
      lower.includes('unban me') ||
      lower.includes('locked out of my account') ||
      lower.includes('money debited') ||
      lower.includes('debited but') ||
      lower.includes('refund') ||
      lower.includes('billing error') ||
      lower.includes('charged twice') ||
      lower.includes('wrong score on assessment') ||
      lower.includes('database correction') ||
      lower.includes('points disappeared') ||
      lower.includes('report abuse') ||
      lower.includes('harassment') ||
      lower.includes('talk to human') ||
      lower.includes('talk to a human') ||
      lower.includes('speak with human') ||
      lower.includes('speak with a human') ||
      lower.includes('speak to human') ||
      lower.includes('speak to a human') ||
      lower.includes('speak to agent') ||
      lower.includes('speak to an agent') ||
      lower.includes('speak with agent') ||
      lower.includes('speak with an agent') ||
      lower.includes('talk to agent') ||
      lower.includes('talk to an agent') ||
      lower.includes('human agent') ||
      lower.includes('human support') ||
      lower.includes('real person') ||
      lower.includes('admin please') ||
      lower.includes('speak to admin') ||
      lower.includes('talk to admin') ||
      lower.includes('representative') ||
      lower.includes('contact staff');

    if (requiresEscalation) {
      return {
        answer:
          'I have recorded and escalated your inquiry to our Support Administration team for review (Ticket status: WAITING_FOR_ADMIN). A staff member will inspect the account and assist you directly. AI assistants cannot perform manual database or score corrections.',
        needsHumanSupport: true,
        suggestedAction: 'escalate_to_admin',
        status: 'success',
      };
    }

    // C. Grounded answers for standard Brain Buzz capabilities

    // 1. Password Management & Account Credentials
    if (
      lower.includes('password') ||
      lower.includes('change password') ||
      lower.includes('reset password') ||
      lower.includes('forgot password') ||
      lower.includes('update password') ||
      lower.includes('new password')
    ) {
      return {
        answer:
          'To change or reset your password in Brain Buzz:\n\n1. In the app, tap the Profile tab in the bottom navigation.\n2. Tap the Settings icon (or Edit Profile).\n3. Tap "Change Password", enter your current password, type your new password, and confirm.\n\nIf you forgot your password or cannot log in:\n1. On the login screen, tap "Forgot Password?".\n2. Enter your registered email to receive an instant OTP code.\n3. Enter the code in the app to set a new secure password.',
        needsHumanSupport: false,
        suggestedAction: 'continue_chat',
        status: 'success',
      };
    }

    // 2. Profile, Faculty, Department & Level Management
    if (
      lower.includes('change faculty') ||
      lower.includes('change department') ||
      lower.includes('change level') ||
      lower.includes('wrong department') ||
      lower.includes('wrong faculty') ||
      lower.includes('edit profile') ||
      lower.includes('update profile') ||
      lower.includes('100l') ||
      lower.includes('200l') ||
      lower.includes('300l') ||
      lower.includes('400l') ||
      lower.includes('500l') ||
      lower.includes('profile') ||
      lower.includes('department') ||
      lower.includes('faculty') ||
      lower.includes('level')
    ) {
      return {
        answer:
          'You can configure your Faculty, Department, and academic Level directly in the app:\n\n1. Open the Profile tab.\n2. Tap "Edit Profile".\n3. Select your accurate Faculty, Department, and Level (100L through 500L), then tap "Save Changes".\n\nOnce saved, your Recommended Courses and your faculty badge on the Leaderboard will update automatically.',
        needsHumanSupport: false,
        suggestedAction: 'continue_chat',
        status: 'success',
      };
    }

    // 3. Subscriptions, Payments & Locked Course Access
    if (
      lower.includes('subscribe') ||
      lower.includes('subscription') ||
      lower.includes('locked course') ||
      lower.includes('unlock course') ||
      lower.includes('how to pay') ||
      lower.includes('payment') ||
      lower.includes('paystack') ||
      lower.includes('weekly plan') ||
      lower.includes('monthly plan') ||
      lower.includes('semester plan') ||
      lower.includes('pricing') ||
      lower.includes('access course')
    ) {
      return {
        answer:
          'Brain Buzz provides subscription plans to unlock full access to department course materials, CBT question banks, and theory assessments:\n\n• Weekly Plan: ₦500\n• Monthly Plan: ₦1,500\n• Semester Plan: ₦4,000\n\nTo subscribe, tap on any locked course card or navigate to Subscription under your Profile tab. Payment is processed securely via Paystack with instant automated activation.',
        needsHumanSupport: false,
        suggestedAction: 'continue_chat',
        status: 'success',
      };
    }

    // 4. Quiz practice & modes (CBT & Theory)
    if (
      lower.includes('start a quiz') ||
      lower.includes('take a quiz') ||
      lower.includes('practice by faculty') ||
      lower.includes('cbt') ||
      lower.includes('theory') ||
      lower.includes('quiz') ||
      lower.includes('timer') ||
      lower.includes('practice')
    ) {
      return {
        answer:
          'Brain Buzz offers two assessment modes for every course:\n\n• CBT Practice: Timed multiple-choice questions with instant scoring, question explanations, and comprehensive answer reviews.\n• Theory Practice: Essay-style conceptual questions evaluated directly against faculty marking rubrics, highlighting your strengths and missing points.\n\nTo start, select any course from your Home or Explore Faculties screen, choose your assessment mode, set your question count and timer, and tap "Start Practice Quiz".',
        needsHumanSupport: false,
        suggestedAction: 'continue_chat',
        status: 'success',
      };
    }

    // 5. Quiz review & correct/missed answers
    if (
      lower.includes('quiz review') ||
      lower.includes('review') ||
      lower.includes('wrong answer') ||
      lower.includes('correct answer') ||
      lower.includes('green border') ||
      lower.includes('red border') ||
      lower.includes('deceiving') ||
      lower.includes('explanation')
    ) {
      return {
        answer:
          'In Brain Buzz Quiz Review:\n\n• Missed options you selected are outlined with a clear red border.\n• The verified correct option is highlighted with a green border.\n• A detailed explanation is provided beneath each question so you understand the underlying concepts.\n\nYou can review any completed quiz anytime under "Quiz History" on the Profile screen.',
        needsHumanSupport: false,
        suggestedAction: 'continue_chat',
        status: 'success',
      };
    }

    // 6. Quiz history
    if (
      lower.includes('history') ||
      lower.includes('past quiz') ||
      lower.includes('previous score') ||
      lower.includes('attempts') ||
      lower.includes('past attempt')
    ) {
      return {
        answer:
          'You can review all your completed CBT and Theory quiz attempts, dates, percentages, and performance breakdowns under "Quiz History" on your Profile screen.',
        needsHumanSupport: false,
        suggestedAction: 'continue_chat',
        status: 'success',
      };
    }

    // 7. Leaderboard & faculty competition
    if (
      lower.includes('leaderboard') ||
      lower.includes('ranking') ||
      lower.includes('faculty code') ||
      lower.includes('fci') ||
      lower.includes('rank') ||
      lower.includes('competition')
    ) {
      return {
        answer:
          'The Leaderboard ranks scholars and faculties globally across LAUTECH based on verified quiz points. Each scholar’s avatar displays their configured faculty code (e.g., FCI, FET, FPAS) or their first initial if the profile is not yet configured. You can filter rankings by Weekly, Monthly, or All-Time.',
        needsHumanSupport: false,
        suggestedAction: 'continue_chat',
        status: 'success',
      };
    }

    // 8. Achievements, badges & streaks
    if (
      lower.includes('achievement') ||
      lower.includes('badge') ||
      lower.includes('streak') ||
      lower.includes('streaks') ||
      lower.includes('points')
    ) {
      return {
        answer:
          'Brain Buzz features 30 achievements (such as Early Bird, Quiz Legend, Century, Marathon, and study streaks) that unlock automatically as you complete quizzes. Daily practice builds your Study Streak for bonus score multipliers. You can track your badges and streaks under "Achievements" on your Profile screen.',
        needsHumanSupport: false,
        suggestedAction: 'continue_chat',
        status: 'success',
      };
    }

    // 9. Opportunities, scholarships & communities
    if (
      lower.includes('scholarship') ||
      lower.includes('organisation') ||
      lower.includes('organization') ||
      lower.includes('tutorial') ||
      lower.includes('opportunity') ||
      lower.includes('community') ||
      lower.includes('whatsapp') ||
      lower.includes('telegram')
    ) {
      return {
        answer:
          'You can explore upcoming Scholarships, Student Organisations, and Tutorials in the Opportunities section from your Profile tab. You can also join the official Brain Buzz WhatsApp and Telegram student communities directly from the community cards on your Profile screen.',
        needsHumanSupport: false,
        suggestedAction: 'continue_chat',
        status: 'success',
      };
    }

    // 10. Appearance & Dark Mode
    if (
      lower.includes('dark mode') ||
      lower.includes('light mode') ||
      lower.includes('theme') ||
      lower.includes('appearance')
    ) {
      return {
        answer:
          'To switch between Dark Mode and Light Mode, open the Profile tab, tap "Settings", and toggle the "Dark Mode" switch. Your preference will be saved automatically.',
        needsHumanSupport: false,
        suggestedAction: 'continue_chat',
        status: 'success',
      };
    }

    // 11. Feedback & Suggestions
    if (
      lower.includes('feedback') ||
      lower.includes('suggestion') ||
      lower.includes('suggest feature') ||
      lower.includes('survey')
    ) {
      return {
        answer:
          'You can share your thoughts or report app frictions under "Share Feedback" on your Profile tab. Student suggestions are reviewed regularly by our team to guide upcoming features.',
        needsHumanSupport: false,
        suggestedAction: 'continue_chat',
        status: 'success',
      };
    }

    // D. Safe Fallback — When knowledge is not specifically matched, answer helpfully WITHOUT escalating to admin!
    return {
      answer:
        'Hello! I am your Brain Buzz AI Support Assistant. I can assist you with:\n\n• Changing or resetting your password\n• Configuring your Faculty, Department, and academic Level\n• Unlocking courses and subscription plans\n• Taking CBT and Theory practice quizzes\n• Reviewing missed quiz questions and correct answers\n• Checking your Quiz History, study streaks, and Leaderboard rankings\n\nPlease let me know which area you need assistance with, and I will be happy to guide you!',
      needsHumanSupport: false,
      suggestedAction: 'continue_chat',
      status: 'success',
    };
  }
}

export const aiSupportAssistant = new SupportAssistantAI();
