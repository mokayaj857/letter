import { gameArt } from "@/assets/icons";
import type { AnyGame } from "@/games/types";
import {
  foundationsQuiz,
  foundationsCrossword1,
  foundationsCrossword2,
  foundationsCrossword3,
  foundationsCrossword4,
} from "@/games/money-basics/foundations-of-money";
import {
  kenyanCurrencyQuiz1,
  kenyanCurrencyCrossword1,
  kenyanCurrencyCrossword2,
  kenyanCurrencyCrossword3,
  kenyanCurrencyCrossword4,
  tactileSecurityActivity,
} from "@/games/money-basics/features-of-kenyan-currency";
import {
  mpesaQuiz,
  mpesaGoQuiz,
  mpesaCrossword1,
  mpesaCrossword2,
} from "@/games/money-basics/characteristics-of-mpesa";
import {
  kenyanExportsWordSearch,
  kenyanExportsQuiz,
} from "@/games/money-basics/kenyan-exports";
import {
  kenyanImportsWordSearch1,
  kenyanImportsWordSearch2,
  kenyanImportsQuiz,
} from "@/games/money-basics/kenyan-imports";
import {
  currenciesKenyaWordSearch1,
  currenciesKenyaWordSearch2,
  currenciesKenyaQuiz,
  currenciesKenyaCryptogram,
} from "@/games/money-basics/currencies-of-kenya";
import {
  historyOfTradeWordSearch2,
  historyOfTradeWordSearch3,
  historyOfTradeWordSearch4,
  historyOfTradeQuiz,
  historyOfTradeCrossword1,
  historyOfTradeCrossword5,
} from "@/games/global-money/history-of-trade";
import {
  currenciesAfricaWordSearch1,
  currenciesAfricaWordSearch2,
  currenciesAfricaQuiz,
} from "@/games/global-money/currencies-africa";
import {
  currenciesAmericaWordSearch,
  currenciesEuropeWordSearch,
  currenciesMiddleEastWordSearch,
  currenciesAsiaWordSearch1,
  currenciesAsiaWordSearch2,
} from "@/games/global-money/currencies-world";
import {
  africaExportsWordSearch1,
  africaExportsWordSearch2,
  africaExportsWordSearch3,
} from "@/games/global-money/africa-exports";
import {
  currenciesAfricaCryptogram,
  currenciesAfricaCryptoQuiz,
  afroNoteActivity,
  currenciesAmericaCryptogram,
  currenciesAmericaQuiz,
  worldCupTicketActivity,
  currenciesEuropeCryptogram,
  currenciesEuropeQuiz,
  europeDailyCapActivity,
  currenciesMiddleEastCryptogram,
  currenciesMiddleEastQuiz,
  currenciesAsiaCryptogram,
  currenciesAsiaQuiz,
  africanCitiesWordSearch,
} from "@/games/global-money/cryptograms";
import {
  budgetingCrossword1,
  budgetingWordSearch2,
  budgetingWordSearch3,
  budgetingQuiz,
  schoolBudgetChallengeActivity,
  homeTreasureHuntActivity,
} from "@/games/spending-saving/budgeting";
import {
  consumerSkillsWordSearch1,
  consumerSkillsWordSearch2,
  consumerSkillsWordSearch3,
  consumerSkillsWordSearch4,
  consumerSkillsWordSearch5,
  consumerSkillsQuiz,
} from "@/games/spending-saving/consumer-skills";
import {
  savvyShopperWordSearch,
  savvyShopperQuiz,
} from "@/games/spending-saving/savvy-shopper";
import {
  paymentMethodsWordSearch1,
  paymentMethodsWordSearch2,
  paymentMethodsWordSearch3,
  paymentMethodsQuiz,
} from "@/games/spending-saving/methods-of-payment";
import {
  bankingWordSearch1,
  bankingWordSearch2,
  bankingQuiz,
  bankAccountsMatcherActivity,
  savingWordSearch,
  bankingSwahiliWordSearch,
} from "@/games/spending-saving/banking";
import {
  bankingCryptogram,
  bankingCryptoQuiz,
  teenAccountActivity,
  bankAccountsCryptogram,
  bankAccountsQuiz,
} from "@/games/spending-saving/banking-cryptograms";
import {
  videoGamesCrossword1,
  videoGamesCrossword2,
  videoGamesCrossword3,
  videoGamesQuiz,
  squadOutingActivity,
} from "@/games/spending-saving/video-games";
import {
  creditLoansWordSearch1,
  creditLoansWordSearch2,
  creditLoansQuiz,
} from "@/games/spending-saving/credit-loans";
import {
  digitalEconomyWordSearch,
  digitalEconomyQuiz,
} from "@/games/spending-saving/digital-economy";
import {
  wouldYouRatherActivity,
  smartMoneyPledgeActivity,
} from "@/games/spending-saving/activities";
import {
  earningQuiz,
  earningCrossword1,
  earningCrossword2,
  earningCrossword3,
  earningCrossword4,
  earningQuiz2,
  earningWordSearch1,
  earningWordSearch2,
} from "@/games/earning-growing/earning";
import {
  taxesWordSearch1,
  taxesWordSearch2,
} from "@/games/spending-saving/taxes";
import {
  consumerSkillsCrossword1,
  consumerSkillsCrossword2,
  savvyShopperCrossword1,
  savvyShopperCrossword2,
  creditLoansCrossword1,
  creditLoansCrossword2,
  digitalEconomyCrossword1,
  digitalEconomyCrossword2,
  budgetingCrossword2,
  careersCrossword1,
  entrepreneurshipCrossword1,
  investingCrossword1,
  paymentMethodsCrossword1,
} from "@/games/pdf-rest-crosswords";
import {
  careersWordSearch1,
  careersWordSearch2,
  careersWordSearch3,
  careersWordSearch4,
  careersWordSearch5,
  careersWordSearch6,
  careersWordSearch7,
  careersWordSearch8,
  careersWordSearch9,
  careersWordSearch10,
  careersQuiz1,
  careersQuiz2,
} from "@/games/earning-growing/careers-employment";
import {
  entrepreneurshipWordSearch1,
  entrepreneurshipWordSearch2,
  entrepreneurshipWordSearch3,
  entrepreneurshipQuiz,
  photographerGigActivity,
} from "@/games/earning-growing/entrepreneurship";
import {
  investingWordSearch1,
  investingWordSearch2,
  investingWordSearch3,
  investingWordSearch4,
  investingWordSearch5,
  investingQuiz1,
  investingQuiz2,
} from "@/games/earning-growing/investing";
import {
  buyingCarQuiz,
  buyingHouseQuiz,
  cryptocurrencyQuiz,
  gamblingQuiz,
  philanthropyQuiz,
  financialDiscriminationQuiz,
  payingTaxQuiz,
  payingForCollegeQuiz,
  insuranceQuiz,
  planningForRetirementQuiz,
  socialSecurityQuiz,
  predatoryLendingQuiz,
} from "@/games/life-money";
import { chunkQuiz } from "@/games/life-money/helpers";

export interface Level {
  title: string;
  kind: "wordsearch" | "crossword" | "quiz" | "cryptogram" | "sim" | "activity" | "lesson" | "boss";
  state: "done" | "current" | "locked";
  xp: number;
  gameData?: AnyGame;
  unitTitle?: string;
}

export interface Game {
  id: string;
  title: string;
  blurb: string;
  art: string;
  tint: string;
  locked?: boolean;
  comingSoon?: boolean;
  unlockXp?: number;
  done: number;
  levels: Level[];
}

const LEVEL_KIND_ORDER: Record<Level["kind"], number> = {
  lesson: 0,
  quiz: 1,
  boss: 1,
  cryptogram: 2,
  activity: 3,
  sim: 3,
  wordsearch: 4,
  crossword: 5,
};

function withProgress(levels: Omit<Level, "state">[], opening: "done" | "current" = "current"): Level[] {
  return levels.map((level, i) => ({
    ...level,
    state: i === 0 ? opening : opening === "done" && i === 1 ? "current" : "locked",
  }));
}

function orderedTopic(...parts: Omit<Level, "state">[][]): Omit<Level, "state">[] {
  return parts.flat().sort((a, b) => LEVEL_KIND_ORDER[a.kind] - LEVEL_KIND_ORDER[b.kind]);
}

function lv(
  title: string,
  kind: Level["kind"],
  xp: number,
  gameData: AnyGame,
  unitTitle?: string,
): Omit<Level, "state"> {
  return { title, kind, xp, gameData, ...(unitTitle ? { unitTitle } : {}) };
}

export const games: Game[] = [
  {
    id: "money-basics",
    title: "Money Basics",
    blurb: "Where money comes from, value, Kenyan currency & trade.",
    art: gameArt["money-basics"],
    tint: "bg-sun",
    done: 1,
    levels: withProgress(
      [
        ...orderedTopic([
          lv("Foundations of Money: Puzzle 1", "crossword", 75, foundationsCrossword1),
          lv("Foundations of Money: Puzzle 2", "crossword", 75, foundationsCrossword2),
          lv("Foundations of Money: Puzzle 3", "crossword", 75, foundationsCrossword3),
          lv("Foundations of Money: Puzzle 4", "crossword", 75, foundationsCrossword4),
          lv("Foundations of Money: Quiz", "quiz", 80, foundationsQuiz),
        ]),
        ...orderedTopic([
          lv("Features of Kenyan Currency: Puzzle 1", "crossword", 75, kenyanCurrencyCrossword1),
          lv("Features of Kenyan Currency: Puzzle 2", "crossword", 75, kenyanCurrencyCrossword2),
          lv("Features of Kenyan Currency: Puzzle 3", "crossword", 75, kenyanCurrencyCrossword3),
          lv("Features of Kenyan Currency: Puzzle 4", "crossword", 75, kenyanCurrencyCrossword4),
          lv("Features of Kenyan Currency: Quiz", "quiz", 80, kenyanCurrencyQuiz1),
          lv("Banknote Tactile Bars Inspection", "activity", 100, tactileSecurityActivity),
        ]),
        ...orderedTopic([
          lv("Characteristics of M-Pesa: Puzzle 1", "crossword", 70, mpesaCrossword1),
          lv("Characteristics of M-Pesa: Puzzle 2", "crossword", 70, mpesaCrossword2),
          lv("Characteristics of M-Pesa: Quiz", "quiz", 80, mpesaQuiz),
          lv("M-Pesa GO & Youth Security Quiz", "quiz", 80, mpesaGoQuiz),
        ]),
        ...orderedTopic([
          lv("Kenyan Exports: Word Search", "wordsearch", 60, kenyanExportsWordSearch),
          lv("Kenyan Exports: Quiz", "quiz", 80, kenyanExportsQuiz),
        ]),
        ...orderedTopic([
          lv("Kenyan Imports: Word Search", "wordsearch", 60, kenyanImportsWordSearch1),
          lv("Kenyan Imports: Word Search 2", "wordsearch", 60, kenyanImportsWordSearch2),
          lv("Kenyan Imports: Quiz", "quiz", 80, kenyanImportsQuiz),
        ]),
        ...orderedTopic([
          lv("Currencies of Kenya: Word Search 1", "wordsearch", 60, currenciesKenyaWordSearch1),
          lv("Currencies of Kenya: Word Search 2", "wordsearch", 60, currenciesKenyaWordSearch2),
          lv("Currencies of Kenya: Quiz", "quiz", 80, currenciesKenyaQuiz),
          lv("Currencies of Kenya: A1Z26 Cryptogram", "cryptogram", 150, currenciesKenyaCryptogram),
        ]),
      ],
      "done",
    ),
  },
  {
    id: "global-money",
    title: "Global Money & Trade",
    blurb: "Ancient African trade routes, cowrie shells, and world currencies.",
    art: gameArt["digital-money"],
    tint: "bg-sky",
    done: 0,
    levels: withProgress([
        ...orderedTopic([
          lv("History of Trade in Africa: Puzzle 1", "crossword", 75, historyOfTradeCrossword1),
          lv("History of Trade in Africa: Word Search 2", "wordsearch", 60, historyOfTradeWordSearch2),
          lv("History of Trade in Africa: Word Search 3", "wordsearch", 60, historyOfTradeWordSearch3),
          lv("History of Trade in Africa: Word Search 4", "wordsearch", 60, historyOfTradeWordSearch4),
          lv("Trans-Saharan & Maritime Trade: Quiz", "quiz", 80, historyOfTradeQuiz),
          lv("History of Trade in Africa: Puzzle 5", "crossword", 75, historyOfTradeCrossword5),
        ]),
        ...orderedTopic([
          lv("Currencies of Africa: Word Search", "wordsearch", 60, currenciesAfricaWordSearch1),
          lv("Currencies of Africa: Word Search 2", "wordsearch", 60, currenciesAfricaWordSearch2),
          lv("Notable Cities of Africa: Word Search", "wordsearch", 60, africanCitiesWordSearch),
          lv("Currencies of Africa: Quiz", "quiz", 80, currenciesAfricaQuiz),
          lv("Currencies of Africa: Cryptogram Quiz", "quiz", 80, currenciesAfricaCryptoQuiz),
          lv("Currencies of Africa: A1Z26 Cryptogram", "cryptogram", 150, currenciesAfricaCryptogram),
          lv("Design a 100 Afro Note", "activity", 100, afroNoteActivity),
        ]),
        ...orderedTopic([
          lv("Currencies of the Americas: Word Search", "wordsearch", 60, currenciesAmericaWordSearch),
          lv("Currencies of the Americas: Quiz", "quiz", 80, currenciesAmericaQuiz),
          lv("Currencies of the Americas: A1Z26 Cryptogram", "cryptogram", 150, currenciesAmericaCryptogram),
          lv("The Three-Nation Ticket Budget", "activity", 100, worldCupTicketActivity),
        ]),
        ...orderedTopic([
          lv("Currencies of Europe: Word Search", "wordsearch", 60, currenciesEuropeWordSearch),
          lv("Currencies of Europe: Quiz", "quiz", 80, currenciesEuropeQuiz),
          lv("Currencies of Europe: A1Z26 Cryptogram", "cryptogram", 150, currenciesEuropeCryptogram),
          lv("The Daily Cap Calculation", "activity", 100, europeDailyCapActivity),
        ]),
        ...orderedTopic([
          lv("Currencies of the Middle East: Word Search", "wordsearch", 60, currenciesMiddleEastWordSearch),
          lv("Currencies of the Middle East: Quiz", "quiz", 80, currenciesMiddleEastQuiz),
          lv("Currencies of the Middle East: A1Z26 Cryptogram", "cryptogram", 150, currenciesMiddleEastCryptogram),
        ]),
        ...orderedTopic([
          lv("Currencies of Asia: Word Search 1", "wordsearch", 60, currenciesAsiaWordSearch1),
          lv("Currencies of Asia: Word Search 2", "wordsearch", 60, currenciesAsiaWordSearch2),
          lv("Currencies of Asia: Quiz", "quiz", 80, currenciesAsiaQuiz),
          lv("Currencies of Asia: A1Z26 Cryptogram", "cryptogram", 150, currenciesAsiaCryptogram),
        ]),
        ...orderedTopic([
          lv("Africa’s Exports: Word Search 1", "wordsearch", 60, africaExportsWordSearch1),
          lv("Africa’s Exports: Word Search 2", "wordsearch", 60, africaExportsWordSearch2),
          lv("Africa’s Exports: Word Search 3", "wordsearch", 60, africaExportsWordSearch3),
        ]),
      ]),
  },
  {
    id: "earning",
    title: "Earning",
    blurb: "Active wages, college funding, future careers, freelancing and workplace fair play.",
    art: gameArt["smart-spender"],
    tint: "bg-leaf",
    done: 0,
    levels: withProgress([
      ...orderedTopic([
        lv("Types of Income: Puzzle 1", "crossword", 75, earningCrossword1),
        lv("Types of Income: Puzzle 2", "crossword", 75, earningCrossword2),
        lv("Types of Income: Puzzle 3", "crossword", 75, earningCrossword3),
        lv("Types of Income: Puzzle 4", "crossword", 75, earningCrossword4),
        lv("Earned vs Passive Income: Quiz", "quiz", 80, earningQuiz),
        lv("Types of Income: Quiz 2", "quiz", 80, earningQuiz2),
        lv("Income Streams: Word Search 1", "wordsearch", 60, earningWordSearch1),
        lv("Income Streams: Word Search 2", "wordsearch", 60, earningWordSearch2),
      ]),
      ...chunkQuiz(payingForCollegeQuiz).map((p) => lv(p.title, "quiz", 50, p)),
      ...orderedTopic([
        lv("Careers & Employment: Word Search 1", "wordsearch", 60, careersWordSearch1),
        lv("Careers & Employment: Word Search 2", "wordsearch", 60, careersWordSearch2),
        lv("Careers in Modern Kenya: Crossword", "crossword", 75, careersCrossword1),
        lv("Workplace Skills & Ethics: Word Search", "wordsearch", 60, careersWordSearch3),
        lv("Careers & Employment: Word Search 4", "wordsearch", 60, careersWordSearch4),
        lv("Careers & Employment: Word Search 5", "wordsearch", 60, careersWordSearch5),
        lv("Careers & Employment: Word Search 6", "wordsearch", 60, careersWordSearch6),
        lv("Careers & Employment: Word Search 7", "wordsearch", 60, careersWordSearch7),
        lv("Careers & Employment: Word Search 8", "wordsearch", 60, careersWordSearch8),
        lv("Careers & Employment: Word Search 9", "wordsearch", 60, careersWordSearch9),
        lv("Careers & Employment: Word Search 10", "wordsearch", 60, careersWordSearch10),
        lv("Career Navigation & Employability: Quiz", "quiz", 80, careersQuiz1),
        lv("Professional Ethics Quiz", "quiz", 150, careersQuiz2),
      ]),
      ...chunkQuiz(financialDiscriminationQuiz).map((p) => lv(p.title, "quiz", 50, p)),
    ]),
  },
  {
    id: "entrepreneurship",
    title: "Entrepreneurship",
    blurb: "Start a mini business, calculate profit, pitch like a founder and harness community chamas.",
    art: gameArt["young-hustler"],
    tint: "bg-sun",
    done: 0,
    levels: withProgress([
      ...orderedTopic([
        lv("Startup Foundations & Strategy: Word Search", "wordsearch", 60, entrepreneurshipWordSearch1),
        lv("Startup Strategy & Capital: Crossword", "crossword", 75, entrepreneurshipCrossword1),
        lv("Branding, Pitch & Suppliers: Word Search", "wordsearch", 60, entrepreneurshipWordSearch2),
        lv("Business Expansion & Permits: Word Search", "wordsearch", 60, entrepreneurshipWordSearch3),
        lv("Business Planning & Jua Kali: Quiz", "quiz", 80, entrepreneurshipQuiz),
        lv("Family Event Photographer Gig Project", "activity", 150, photographerGigActivity),
      ]),
      ...chunkQuiz(philanthropyQuiz).map((p) => lv(p.title, "quiz", 50, p)),
    ]),
  },
  {
    id: "budgeting",
    title: "Budgeting",
    blurb: "Plan a monthly budget, needs vs wants, car financing, and expense tracking.",
    art: gameArt["budget-boss"],
    tint: "bg-primary-soft",
    done: 0,
    levels: withProgress([
      ...orderedTopic([
        lv("Budget Allocation & Priorities: Quiz", "quiz", 80, budgetingQuiz),
        lv("Expense Forecasts & Cutbacks: Word Search", "wordsearch", 60, budgetingWordSearch2),
        lv("Fixed vs Variable Costs: Word Search", "wordsearch", 60, budgetingWordSearch3),
        lv("Budgeting: Puzzle 1", "crossword", 75, budgetingCrossword1),
        lv("Budgeting Essentials: Crossword 2", "crossword", 75, budgetingCrossword2),
        lv("The KSh 8,000 School Shopping Challenge", "activity", 120, schoolBudgetChallengeActivity),
      ]),
      ...orderedTopic([
        lv("Video Games: Quiz", "quiz", 80, videoGamesQuiz),
        lv("Video Games: Puzzle 1", "crossword", 75, videoGamesCrossword1),
        lv("Video Games: Puzzle 2", "crossword", 75, videoGamesCrossword2),
        lv("Video Games: Puzzle 3", "crossword", 75, videoGamesCrossword3),
        lv("Plan a Squad Outing", "activity", 100, squadOutingActivity),
      ]),
      ...chunkQuiz(buyingCarQuiz).map((p) => lv(p.title, "quiz", 50, p)),
    ]),
  },
  {
    id: "saving",
    title: "Saving",
    blurb: "Emergency funds, bank accounts, debt defense, and delayed gratification.",
    art: gameArt["save-invest"],
    tint: "bg-sky",
    done: 0,
    levels: withProgress([
      ...orderedTopic([
        lv("Banking & Savings Accounts: Quiz", "quiz", 80, bankingQuiz),
        lv("Banking Cryptogram: Quiz", "quiz", 80, bankingCryptoQuiz),
        lv("Saving: Word Search", "wordsearch", 60, savingWordSearch),
        lv("Banking Foundations & Deposits: Word Search", "wordsearch", 60, bankingWordSearch1),
        lv("Banking: Word Search 2", "wordsearch", 60, bankingWordSearch2),
        lv("Banking Swahili: Word Search", "wordsearch", 60, bankingSwahiliWordSearch),
        lv("Opening a Teen Account", "activity", 100, teenAccountActivity),
      ]),
      ...orderedTopic([
        lv("Types of Bank Accounts: Quiz", "quiz", 80, bankAccountsQuiz),
        lv("Types of Bank Accounts: A1Z26 Cryptogram", "cryptogram", 150, bankAccountsCryptogram),
        lv("Piggy Vault Match-Up", "activity", 150, bankAccountsMatcherActivity),
      ]),
      ...orderedTopic([
        lv("Payment Security & PIN: Quiz", "quiz", 80, paymentMethodsQuiz),
        lv("Methods of Payment: Word Search", "wordsearch", 60, paymentMethodsWordSearch1),
        lv("Methods of Payment: Word Search 2", "wordsearch", 60, paymentMethodsWordSearch2),
        lv("Methods of Payment: Word Search 3", "wordsearch", 60, paymentMethodsWordSearch3),
        lv("Payment Methods & Cards: Crossword", "crossword", 75, paymentMethodsCrossword1),
      ]),
      ...chunkQuiz(predatoryLendingQuiz).map((p) => lv(p.title, "quiz", 50, p)),
      ...chunkQuiz(gamblingQuiz).map((p) => lv(p.title, "quiz", 50, p)),
    ]),
  },
  {
    id: "investing",
    title: "Investing",
    blurb: "Stocks, bonds, retirement compounding, and digital asset markets.",
    art: gameArt["digital-money"],
    tint: "bg-berry",
    done: 0,
    levels: withProgress([
      ...orderedTopic([
        lv("Investing & Asset Classes: Word Search", "wordsearch", 60, investingWordSearch1),
        lv("Capital Markets & Stocks: Crossword", "crossword", 75, investingCrossword1),
        lv("Investing: Word Search 2", "wordsearch", 60, investingWordSearch2),
        lv("NSE & Capital Markets: Word Search", "wordsearch", 60, investingWordSearch3),
        lv("Investing: Word Search 4", "wordsearch", 60, investingWordSearch4),
        lv("Investing: Word Search 5", "wordsearch", 60, investingWordSearch5),
        lv("Compound Interest & Bonds: Quiz", "quiz", 80, investingQuiz1),
        lv("Nairobi Securities Exchange & Net Worth: Quiz", "quiz", 80, investingQuiz2),
      ]),
      ...chunkQuiz(planningForRetirementQuiz).map((p) => lv(p.title, "quiz", 50, p)),
      ...chunkQuiz(cryptocurrencyQuiz).map((p) => lv(p.title, "quiz", 50, p)),
    ]),
  },
  {
    id: "life-money",
    title: "Life Skills",
    blurb: "Real-world money & street smarts: consumer rights, taxes, credit, housing, insurance, and social safety nets.",
    art: gameArt["young-hustler"],
    tint: "bg-leaf",
    done: 0,
    levels: (() => {
      const payingTaxSlices = chunkQuiz(payingTaxQuiz, 14);
      const buyingHouseSlices = chunkQuiz(buyingHouseQuiz, 13);
      const insuranceSlices = chunkQuiz(insuranceQuiz, 13);
      const socialSecuritySlices = chunkQuiz(socialSecurityQuiz, 13);

      return withProgress([
        // SECTION 1: Taxes & Public Revenue
        lv("Paying Tax · Part 1: Foundations & KRA", "quiz", 50, payingTaxSlices[0]!, "Taxes & Public Revenue"),
        lv("Consumer Skills & Rights: Quiz", "quiz", 80, consumerSkillsQuiz, "Taxes & Public Revenue"),
        lv("Taxes: Revenue & Treasury Word Search", "wordsearch", 60, taxesWordSearch1, "Taxes & Public Revenue"),
        lv("Consumer Rights: Crossword Puzzle", "crossword", 75, consumerSkillsCrossword1, "Taxes & Public Revenue"),

        // SECTION 2: Tax Compliance & Business
        lv("Paying Tax · Part 2: Business & Compliance", "quiz", 50, payingTaxSlices[1]!, "Tax Compliance & Business"),
        lv("Savvy Shopper & Unit Pricing: Quiz", "quiz", 80, savvyShopperQuiz, "Tax Compliance & Business"),
        lv("Taxes: Subsidies & Tariffs Word Search", "wordsearch", 60, taxesWordSearch2, "Tax Compliance & Business"),
        lv("Savvy Shopper & Value Analysis: Crossword", "crossword", 75, savvyShopperCrossword1, "Tax Compliance & Business"),

        // SECTION 3: Smart Consumer & Bargaining
        lv("Buying a House · Part 1: Rent vs. Buy", "quiz", 50, buyingHouseSlices[0]!, "Smart Consumer & Bargaining"),
        lv("Home Treasure Hunt & Waste Audit", "activity", 100, homeTreasureHuntActivity, "Smart Consumer & Bargaining"),
        lv("Savvy Shopper: Word Search", "wordsearch", 60, savvyShopperWordSearch, "Smart Consumer & Bargaining"),
        lv("Consumer Protection: Crossword 2", "crossword", 75, consumerSkillsCrossword2, "Smart Consumer & Bargaining"),

        // SECTION 4: Credit, Loans & Mortgages
        lv("Buying a House · Part 2: Mortgages & Equity", "quiz", 50, buyingHouseSlices[1]!, "Credit, Loans & Mortgages"),
        lv("Credit & Loans Literacy: Quiz", "quiz", 80, creditLoansQuiz, "Credit, Loans & Mortgages"),
        lv("Credit & Loans: Word Search 1", "wordsearch", 60, creditLoansWordSearch1, "Credit, Loans & Mortgages"),
        lv("Credit & Financing Mechanics: Crossword", "crossword", 75, creditLoansCrossword1, "Credit, Loans & Mortgages"),

        // SECTION 5: Debt Defense & Smart Choices
        lv("Insurance & Risk · Part 1: Risk Pooling", "quiz", 50, insuranceSlices[0]!, "Debt Defense & Smart Choices"),
        lv("Would You Rather: Delayed Gratification", "activity", 100, wouldYouRatherActivity, "Debt Defense & Smart Choices"),
        lv("Debt Defense & Repayment: Word Search", "wordsearch", 60, creditLoansWordSearch2, "Debt Defense & Smart Choices"),
        lv("Credit & Loans: Crossword 2", "crossword", 75, creditLoansCrossword2, "Debt Defense & Smart Choices"),

        // SECTION 6: Insurance & Asset Protection
        lv("Insurance & Risk · Part 2: Health, Auto & Gadgets", "quiz", 50, insuranceSlices[1]!, "Insurance & Risk Protection"),
        lv("Financial Security & Scam Defense: A1Z26 Cryptogram", "cryptogram", 150, bankingCryptogram, "Insurance & Risk Protection"),
        lv("Consumer Rights & Fair Trade: Word Search", "wordsearch", 60, consumerSkillsWordSearch1, "Insurance & Risk Protection"),
        lv("Savvy Shopper: Crossword 2", "crossword", 75, savvyShopperCrossword2, "Insurance & Risk Protection"),

        // SECTION 7: Digital Economy & Tech Skills
        lv("Social Security & Safety Nets · Part 1: Foundations", "quiz", 50, socialSecuritySlices[0]!, "Digital Economy & Tech Skills"),
        lv("Digital Economy & Cloud Tech: Quiz", "quiz", 80, digitalEconomyQuiz, "Digital Economy & Tech Skills"),
        lv("Digital Economy & Tech Skills: Word Search", "wordsearch", 60, digitalEconomyWordSearch, "Digital Economy & Tech Skills"),
        lv("Digital Platforms & Freelancing: Crossword", "crossword", 75, digitalEconomyCrossword1, "Digital Economy & Tech Skills"),

        // SECTION 8: Social Safety Nets & Financial Future
        lv("Social Security & Safety Nets · Part 2: Public Welfare", "quiz", 50, socialSecuritySlices[1]!, "Social Security & Safety Nets"),
        lv("The Smart Money Pledge Ceremony", "activity", 100, smartMoneyPledgeActivity, "Social Security & Safety Nets"),
        lv("Consumer Protection: Word Search 2", "wordsearch", 60, consumerSkillsWordSearch2, "Social Security & Safety Nets"),
        lv("Digital Economy: Crossword 2", "crossword", 75, digitalEconomyCrossword2, "Social Security & Safety Nets"),
      ]);
    })(),
  },
];

const idAliasMap: Record<string, string> = {
  "budget-boss": "budgeting",
  "save-invest": "saving",
  "smart-spender": "budgeting",
  "digital-money": "investing",
  "young-hustler": "entrepreneurship",
};

export const getGame = (id: string): Game | undefined => {
  const targetId = idAliasMap[id] || id;
  return games.find((g) => g.id === targetId);
};
