
import React, { createContext, use, useContext,
  useEffect, useMemo, useReducer } from 'react';
import type { CaseItem, NewCaseDraft, CaseSituation } from '../types/case';
import AsyncStorage from '@react-native-async-storage/async-storage';


// ─── Chave usada no AsyncStorage ─────────────────────────────────────────────

const STORAGE_KEY = "@caodoado:cases";

// ─── Tipos de estado e ações ──────────────────────────────────────────────────

type State = {
  cases: CaseItem[];
  draft: NewCaseDraft;
  lastCreatedCaseID: string | null;
  loadingCases: boolean; // Indica se os casos estão sendo carregados do AsyncStorage
  storageError: string | null;
};

type Action =
  | { type: "draft/addPhoto"; photoURI: string }
  | { type: "draft/removePhoto"; photoURI: string }
  | { type: "draft/clearPhotos" }
  | { type: "draft/setSituation"; situation: CaseSituation | null }
  | { type: "draft/setNotes"; notes: string }
  | { type: "draft/setLocation"; latitude: number; longitude: number }
  | { type: "draft/reset" }
  | { type: "cases/hydrate"; cases: CaseItem[] }
  | { type: "cases/add"; newCase: CaseItem }
  | { type: "cases/setLoading"; loading: boolean }
  | { type: "storage/setError"; message: string | null };

const MAX_PHOTOS = 3;


const initialDraft: NewCaseDraft = {
  photoUris: [],
  location: {
    latitude: 0,
    longitude: 0,
  },
  situation: null,
  notes: "",
 //lastCreatedCaseID: null,
};

const initialState: State = {
  cases: [],
  draft: initialDraft,
  lastCreatedCaseID: null,
  loadingCases: true,
  storageError: null,
};

function genID() {
  return Math.random().toString(36).substr(2, 9);
}

function isValidLocation(lat: number, lon: number): boolean {
  return lat !== 0 && lon !== 0;
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "draft/addPhoto":
      return { ...state, draft: 
        { ...state.draft, photoUris: [...state.draft.photoUris, action.photoURI] } };
    case "draft/removePhoto":
      return { ...state, draft: 
        { ...state.draft, photoUris: state.draft.photoUris.filter(uri => uri !== action.photoURI) } };
    case "draft/clearPhotos":
      return { ...state, draft: 
        { ...state.draft, photoUris: [] } };
    case "draft/setSituation":
      return { ...state, draft: { ...state.draft, situation: action.situation } };
    case "draft/setNotes":
      return { ...state, draft: { ...state.draft, notes: action.notes } };
    case "draft/setLocation":
      return { ...state, draft: { ...state.draft, location: { latitude: action.latitude, longitude: action.longitude } } };
    case "draft/reset":
      return { ...state, draft: initialDraft, lastCreatedCaseID: null };
    //disparado na inicialização do app para carregar os casos do AsyncStorage
    case "cases/hydrate":
      return { ...state, cases: action.cases, loadingCases: false };
    //adiciona um novo caso à lista e salva no AsyncStorage
    case "cases/add":
      return { ...state, 
        cases: [...state.cases, action.newCase], 
        lastCreatedCaseID: action.newCase.id };
    case "cases/setLoading":
      return { ...state, loadingCases: action.loading };
    case "storage/setError":
      return { ...state, storageError: action.message };
    default:
      return state;
  }
}

//Helper para salvar casos no AsyncStorage

function isValidCase(value: unknown): value is CaseItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<CaseItem>;
  return typeof item.id === "string"
    && typeof item.status === "string"
    && typeof item.situation === "string"
    && typeof item.createdAtISO === "string"
    && typeof item.location?.latitude === "number"
    && typeof item.location.longitude === "number"
    && typeof item.photosCount === "number"
    && (!item.photoUris || (Array.isArray(item.photoUris) && item.photoUris.every(uri => typeof uri === "string")));
}

async function loadCases(): Promise<{ cases: CaseItem[]; error: string | null }> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw == null) return { cases: [], error: null };

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isValidCase)) {
      return { cases: [], error: "Os dados locais estão incompatíveis com esta versão do aplicativo." };
    }
    return { cases: parsed, error: null };
  } catch (e) {
    console.error("Failed to load cases from AsyncStorage", e);
    return {
      cases: [],
      error: "Não foi possível carregar os casos locais. Verifique o armazenamento do dispositivo.",
    };
  }
}

async function saveCases(cases: CaseItem[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
}

const AppStoreContext = createContext<{ 
  state: State; 
  dispatch: React.Dispatch<Action>;
  persistCase: (newCase: CaseItem) => Promise<void>;
} | undefined>(undefined);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Na inicialização, carregar casos do AsyncStorage
  useEffect(() => {
    dispatch({ type: "cases/setLoading", loading: true });
    loadCases().then(({ cases, error }) => {
      dispatch({ type: "cases/hydrate", cases });
      dispatch({ type: "storage/setError", message: error });
    });
  }, []);

  const persistCase = async (newCase: CaseItem): Promise<void> => {
    if (state.loadingCases) {
      throw new Error("Os casos locais ainda estão sendo carregados.");
    }

    const nextCases = [...state.cases, newCase];
    try {
      await saveCases(nextCases);
      dispatch({ type: "cases/add", newCase });
      dispatch({ type: "storage/setError", message: null });
    } catch (error) {
      console.error("Failed to save cases to AsyncStorage", error);
      dispatch({
        type: "storage/setError",
        message: "Não foi possível salvar o caso no armazenamento local.",
      });
      throw error;
    }
  };

  const value = useMemo(() => ({ state, dispatch, persistCase }), [state]);
  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppStoreContext);
  if (!context) {
    throw new Error("useAppStore must be used within an AppStoreProvider");
  }
  return context;
} 