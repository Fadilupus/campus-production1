// Mock base44 client - returns empty data for all entity calls
const createEntityMock = (name) => ({
  list: async () => [],
  filter: async () => [],
  get: async () => null,
  create: async (data) => ({ id: Date.now(), ...data }),
  update: async (id, data) => ({ id, ...data }),
  delete: async () => {},
});

const createAgentMock = () => ({
  createConversation: async (opts) => ({ id: `conv_${Date.now()}`, ...opts }),
  subscribeToConversation: (id, cb) => {
    setTimeout(() => cb({ type: 'message', content: 'Hallo! Wie kann ich Ihnen helfen?' }), 1000);
    return () => {};
  },
  addMessage: async (conv, msg) => ({ ...msg, id: Date.now() }),
});

export const base44 = {
  entities: new Proxy({}, {
    get: (_, name) => createEntityMock(name),
  }),
  agents: createAgentMock(),
  integrations: {
    Core: {
      SendEmail: async (opts) => { console.log('Email (mock):', opts); return { success: true }; },
    },
  },
  functions: {
    invoke: async (name, args) => { console.log(`Function ${name} (mock):`, args); return { success: true }; },
  },
  auth: {
    me: async () => null,
    logout: async () => {},
  },
};

export default base44;
