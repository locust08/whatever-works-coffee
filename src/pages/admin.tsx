import React from 'react';
import Head from 'next/head';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Bot,
  BrainCircuit,
  ChevronRight,
  CircleCheck,
  History,
  ImagePlus,
  LayoutDashboard,
  MessageCircle,
  Rocket,
  Settings,
  Upload,
  Wand2,
} from 'lucide-react';

const whatsappLink =
  'https://wa.me/601170073191?text=Hi%20Whatever%20Works%20Coffee%2C%20I%20want%20to%20ask%20about%20your%20menu.';

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '#overview' },
  { label: 'Chatbot Setup', icon: Bot, href: '#prompt', active: true },
  { label: 'Product Images', icon: ImagePlus, href: '#product-images' },
  { label: 'Q&A Setup', icon: MessageCircle, href: '#qa-setup' },
  { label: 'Try Me', icon: BrainCircuit, href: '#try' },
  { label: 'Prompt Versions', icon: History, href: '#versions' },
  { label: 'Publish', icon: Rocket, href: '#publish' },
];

const testChatStorageKey = 'wwc-bot-test-chat';

export async function getStaticProps() {
  return { props: { bodyClasses: 'bg-background text-foreground' } };
}

const defaultQaItems = [
  {
    question: 'Do you have delivery?',
    answer:
      'Yes, we can help check delivery availability. Please share your area and the items you want, and we will confirm for you on WhatsApp.',
  },
  {
    question: 'Can I book or reserve first?',
    answer:
      'Yes, you can send us your preferred date, time, and number of pax on WhatsApp, and we will help you check availability.',
  },
  {
    question: 'What are your best sellers?',
    answer:
      'Some of our popular picks are Piccolo, Paris Brest, Chocolate Batik Indulgence, Fruit Punch, Burnt Cheesecake, and Matcha Batik Cake.',
  },
  {
    question: 'Can I see the menu?',
    answer:
      'Yes. You can browse our menu on the website, and if you want something specific, just message us on WhatsApp and we will guide you.',
  },
  {
    question: 'How do I place an order?',
    answer:
      'To place an order, send us the item name, quantity, preferred pickup or delivery time, and your location if delivery is needed.',
  },
];

function MetricCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border bg-muted/40 px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{title}</p>
      <p className="mt-1 text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}

function getMockReply(
  message: string,
  previousMessages: Array<{ role: 'user' | 'assistant'; text: string }> = [],
) {
  const normalized = message.toLowerCase();
  const previousUserMessages = previousMessages.filter((item) => item.role === 'user').map((item) => item.text.toLowerCase());
  const lastUserMessage = [...previousUserMessages].reverse()[0] ?? '';
  const lastAssistantMessage =
    [...previousMessages].reverse().find((item) => item.role === 'assistant')?.text.toLowerCase() ?? '';
  const mentionsDeliveryContext =
    normalized.includes('delivery') ||
    normalized.includes('deliver') ||
    lastUserMessage.includes('delivery') ||
    lastUserMessage.includes('deliver');
  const itemKeywords = [
    'piccolo',
    'paris brest',
    'burnt cheesecake',
    'matcha batik',
    'chocolate batik',
    'fruit punch',
    'lemonade',
    'peppermint',
    'americano',
    'mocha',
    'caramel macchiato',
    'espresso',
    'latte',
    'flat white',
    'cappuccino',
    'matcha',
    'chocolate',
    'cake',
    'coffee',
  ];
  const mentionsKnownItem = itemKeywords.some((item) => normalized.includes(item));
  const mentionedItemsInHistory = itemKeywords.filter((item) =>
    [normalized, ...previousUserMessages].some((text) => text.includes(item)),
  );
  const assistantAskedForItemsOrTime =
    lastAssistantMessage.includes('please also share the item you want') ||
    lastAssistantMessage.includes('please share your area and the items you want') ||
    lastAssistantMessage.includes('tell us which item you are interested in') ||
    lastAssistantMessage.includes('preferred time');
  const assistantAskedForTime =
    lastAssistantMessage.includes('preferred delivery or pickup time') ||
    lastAssistantMessage.includes('preferred time');
  const assistantAskedForContact =
    lastAssistantMessage.includes('full name and contact number') ||
    lastAssistantMessage.includes('contact number');
  const looksLikeTimeOrDate =
    /\b\d{1,2}(:\d{2})?\s?(am|pm)\b/.test(normalized) ||
    /\b(today|tomorrow|tmr|tonight|morning|afternoon|evening|monday|tuesday|wednesday|thursday|friday|saturday|sunday|esok|hari ini)\b/.test(
      normalized,
    ) ||
    /\b\d{1,2}[/-]\d{1,2}([/-]\d{2,4})?\b/.test(normalized);
  const mentionsPickupOrDeliveryChoice =
    normalized.includes('pickup') || normalized.includes('pick up') || normalized.includes('delivery');
  const looksLikeContactInfo =
    /\b01\d{8,9}\b/.test(normalized.replace(/\s+/g, '')) ||
    normalized.includes('my name is') ||
    normalized.includes('i am ');

  const looksLikeLocationOnly =
    normalized.trim().split(/\s+/).length <= 3 &&
    !normalized.includes('menu') &&
    !normalized.includes('coffee') &&
    !normalized.includes('drink') &&
    !normalized.includes('cake') &&
    !normalized.includes('booking') &&
    !normalized.includes('reserve');

  if (mentionsDeliveryContext && looksLikeLocationOnly) {
    return `Thanks! We can check delivery to ${message.trim()}. Please also share the item you want and your preferred time, then we will confirm availability on WhatsApp.`;
  }

  if ((mentionsDeliveryContext || assistantAskedForItemsOrTime) && mentionsKnownItem) {
    return `Thanks! We noted ${message.trim()}. Please share your preferred delivery or pickup time, and we will help you confirm the order on WhatsApp.`;
  }

  if (assistantAskedForTime && (looksLikeTimeOrDate || mentionsPickupOrDeliveryChoice)) {
    const itemsText =
      mentionedItemsInHistory.length > 0
        ? mentionedItemsInHistory
            .filter((item, index, items) => items.indexOf(item) === index)
            .map((item) => item.replace(/\b\w/g, (letter) => letter.toUpperCase()))
            .join(', ')
        : 'your order';

    return `Perfect, we noted ${message.trim()} for ${itemsText}. Please share your full name and contact number on WhatsApp, and we will help you confirm the order.`; 
  }

  if (assistantAskedForContact && looksLikeContactInfo) {
    return 'Thanks! That is enough for us to proceed. Please continue the confirmation on WhatsApp and we will finalize your order details there.';
  }

  if (normalized.includes('delivery') || normalized.includes('deliver')) {
    return 'Hi! We can help check delivery for you. Please share your area and the items you want, then we will confirm availability.';
  }

  if (normalized.includes('cake') || normalized.includes('dessert') || normalized.includes('pastry')) {
    return 'Hi! Yes, we can help with cakes and desserts. Let us know which item you are interested in and when you need it.';
  }

  if (normalized.includes('menu') || normalized.includes('coffee') || normalized.includes('drink')) {
    return 'Hi! Sure, we can share more about the menu. Tell us what type of drink or item you are looking for and we will guide you.';
  }

  if (normalized.includes('booking') || normalized.includes('reserve') || normalized.includes('table')) {
    return 'Hi! We can help with booking enquiries. Please share your preferred date, time, and number of pax.';
  }

  return 'Hi! Thanks for your message. Please share a bit more detail about what you need, and we will help you from there.';
}

export default function AdminPage() {
  const [testMessage, setTestMessage] = React.useState('');
  const [chatMessages, setChatMessages] = React.useState<Array<{ role: 'user' | 'assistant'; text: string }>>([]);
  const [testError, setTestError] = React.useState('');
  const [uploadedImages, setUploadedImages] = React.useState(0);
  const [qaOpen, setQaOpen] = React.useState(false);
  const [qaItems, setQaItems] = React.useState(defaultQaItems);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const savedMessages = window.sessionStorage.getItem(testChatStorageKey);

    if (!savedMessages) {
      return;
    }

    try {
      const parsedMessages = JSON.parse(savedMessages) as Array<{ role: 'user' | 'assistant'; text: string }>;
      if (Array.isArray(parsedMessages)) {
        setChatMessages(parsedMessages);
      }
    } catch {
      window.sessionStorage.removeItem(testChatStorageKey);
    }
  }, []);

  React.useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    window.sessionStorage.setItem(testChatStorageKey, JSON.stringify(chatMessages));
  }, [chatMessages]);

  const completedQaCount = qaItems.filter((item) => item.answer.trim().length > 0).length;

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUploadedImages(event.target.files?.length ?? 0);
  };

  const handleQaAnswerChange = (index: number, value: string) => {
    setQaItems((current) =>
      current.map((item, itemIndex) => (itemIndex === index ? { ...item, answer: value } : item)),
    );
  };

  const handleTestReply = () => {
    const trimmed = testMessage.trim();

    if (!trimmed) {
      setTestError('Please type a customer question first.');
      return;
    }

    setTestError('');
    setChatMessages((current) => [
      ...current,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: getMockReply(trimmed, current) },
    ]);
    setTestMessage('');
  };

  const handleClearConversation = () => {
    setChatMessages([]);
    setTestMessage('');
    setTestError('');
    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem(testChatStorageKey);
    }
  };

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <title>Chatbot Prompt Builder | Whatever Works Coffee</title>
        <link rel="icon" type="image/png" sizes="32x32" href="/shuffle-for-tailwind.png" />
      </Head>

      <SidebarProvider>
        <Sidebar collapsible="offcanvas" className="border-r border-sidebar-border bg-zinc-950 text-zinc-100">
          <SidebarHeader className="border-b border-sidebar-border px-2 py-3">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" className="h-14 rounded-xl hover:bg-sidebar-accent">
                  <div className="flex aspect-square size-9 items-center justify-center overflow-hidden rounded-xl bg-white">
                    <img
                      src="https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/Generated-image-1-removebg-preview.png"
                      alt="WWC logo"
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                  <div className="grid flex-1 text-left leading-tight">
                    <span className="truncate text-sm font-semibold">WWC BOT</span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>

          <SidebarContent className="px-2 py-4">
            <SidebarGroup>
              <SidebarGroupLabel className="px-2 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                Setup
              </SidebarGroupLabel>
              <SidebarMenu>
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton
                        asChild={true}
                        isActive={item.active}
                        className="min-h-10 rounded-xl text-zinc-300 hover:bg-zinc-900 hover:text-zinc-50 data-[active=true]:bg-zinc-900 data-[active=true]:text-zinc-50"
                      >
                        <a href={item.href}>
                          <Icon />
                          <span>{item.label}</span>
                          {item.active && <ChevronRight className="ml-auto size-4" />}
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="px-2 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                Status
              </SidebarGroupLabel>
              <div className="mx-2 rounded-xl border border-zinc-800 bg-zinc-900/80 p-3 text-xs leading-relaxed text-zinc-300">
                <div className="flex items-center gap-2 font-medium text-zinc-100">
                  <CircleCheck className="size-4 text-zinc-100" />
                  Draft setup
                </div>
                <p className="mt-2 text-zinc-400">
                  2 of 5 steps completed. Product images and Q&amp;A are still pending.
                </p>
              </div>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-sidebar-border px-2 py-3">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild={true}
                  className="rounded-xl text-zinc-300 hover:bg-zinc-900 hover:text-zinc-50"
                >
                  <a href="#settings">
                    <Settings />
                    <span>Settings</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="bg-zinc-50">
          <div className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-white/95 px-4 backdrop-blur md:hidden">
            <SidebarTrigger />
            <div>
              <p className="text-sm font-semibold">WWC BOT</p>
            </div>
          </div>

          <main className="min-h-svh bg-zinc-50 px-4 py-5 md:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl space-y-5">
              <section
                id="overview"
                className="flex flex-col gap-4 rounded-2xl border bg-white p-5 shadow-sm md:flex-row md:items-start md:justify-between"
              >
                <div className="max-w-3xl">
                  <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                    Chatbot Prompt Builder
                  </h1>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground md:text-base">
                    Set up, test, improve, and publish a WhatsApp chatbot for menu enquiries, bookings, and customer questions.
                  </p>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row md:justify-end">
                  <Button type="button" variant="outline" className="rounded-xl">
                    Save Draft
                  </Button>
                  <Button type="button" asChild={true} className="rounded-xl bg-zinc-950 text-white hover:bg-zinc-800">
                    <a href={whatsappLink} target="_blank" rel="noreferrer">
                      Publish to WhatsApp
                    </a>
                  </Button>
                </div>
              </section>

              <div className="grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_380px]">
                <section className="space-y-5">
                  <Card id="prompt" className="overflow-hidden rounded-2xl border shadow-sm">
                    <CardHeader className="border-b bg-white px-5 py-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <CardTitle className="text-xl">New chatbot prompt</CardTitle>
                          <CardDescription className="mt-1 text-sm">
                            Build the instruction set that controls how the WhatsApp bot replies.
                          </CardDescription>
                        </div>
                        <Badge variant="secondary" className="w-fit rounded-full px-3 py-1 text-xs">
                          Ready to edit
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3 p-5">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Prompt instruction</label>
                        <Textarea
                          className="min-h-[130px] resize-y rounded-xl text-sm leading-6"
                          defaultValue={`You are the WhatsApp assistant for Whatever Works Coffee. Reply in a warm, friendly, and concise tone. Help customers with menu questions, delivery availability, booking enquiries, opening hours, and payment information. If a customer wants to place an order, ask for the item, quantity, preferred time, and delivery or pickup details. If anything is unclear, ask a short follow-up question before replying.`}
                        />
                      </div>
                      <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                        <Button type="button" className="rounded-xl bg-zinc-950 text-white hover:bg-zinc-800">
                          <Wand2 className="mr-2 size-4" />
                          Generate Prompt
                        </Button>
                        <Button type="button" variant="outline" className="rounded-xl">
                          Save Draft
                        </Button>
                      </div>

                      <div className="rounded-2xl border bg-zinc-50/80 p-4">
                        <div className="mb-4">
                          <h3 className="text-sm font-semibold text-foreground">Model settings</h3>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <span className="text-xs font-medium text-muted-foreground">Model</span>
                            <div className="flex h-10 items-center rounded-xl border border-input bg-background px-3 text-sm font-medium text-foreground">
                              nano
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <span className="text-xs font-medium text-muted-foreground">Prompt version</span>
                            <div className="flex h-10 items-center rounded-xl border border-input bg-background px-3 text-sm font-medium text-foreground">
                              V1 Draft
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <span className="text-xs font-medium text-muted-foreground">Updates per day</span>
                            <div className="flex h-10 items-center rounded-xl border border-input bg-background px-3 text-sm font-medium text-foreground">
                              25
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <span className="text-xs font-medium text-muted-foreground">Chatbot limit</span>
                            <div className="flex h-10 items-center rounded-xl border border-input bg-background px-3 text-sm font-medium text-foreground">
                              1 chatbot / 1 number
                            </div>
                          </div>

                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </section>

                <aside id="try" className="space-y-5">
                  <Card className="overflow-hidden rounded-2xl border shadow-sm xl:sticky xl:top-6">
                    <CardHeader className="border-b bg-white px-5 py-4">
                      <CardTitle className="text-xl">Try your chatbot</CardTitle>
                      <CardDescription className="text-sm">
                        Act as a customer and test the reply before publishing.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 p-5">
                      <div className="rounded-2xl border bg-zinc-50 p-4">
                        <div className="mb-4 flex flex-col items-center justify-center rounded-xl border border-dashed bg-white px-4 py-7 text-center">
                          <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-zinc-100 text-zinc-700">
                            <MessageCircle className="size-5" />
                          </div>
                          <p className="font-medium">Your conversation will appear here.</p>
                          <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                            Use the test box below to simulate customer questions.
                          </p>
                        </div>

                        {chatMessages.length > 0 && (
                          <div className="space-y-3">
                            {chatMessages.map((message, index) => (
                              <div
                                key={`${message.role}-${index}`}
                                className={
                                  message.role === 'user'
                                    ? 'ml-auto w-fit max-w-[85%] rounded-2xl bg-zinc-950 px-4 py-3 text-sm text-white'
                                    : 'w-fit max-w-[88%] rounded-2xl border bg-white px-4 py-3 text-sm shadow-sm'
                                }
                              >
                                {message.text}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Ask something as a customer</label>
                        <Textarea
                          className="min-h-[96px] rounded-xl text-sm"
                          placeholder="Hi, I want to ask about your menu."
                          value={testMessage}
                          onChange={(event) => setTestMessage(event.target.value)}
                        />
                      </div>

                      <Button
                        type="button"
                        className="w-full rounded-xl bg-zinc-950 text-white hover:bg-zinc-800"
                        onClick={handleTestReply}
                      >
                        Test Reply
                      </Button>
                      {chatMessages.length > 0 ? (
                        <Button type="button" variant="outline" className="w-full rounded-xl" onClick={handleClearConversation}>
                          Clear Conversation
                        </Button>
                      ) : null}
                      {testError ? <p className="text-xs text-red-600">{testError}</p> : null}
                    </CardContent>
                  </Card>
                </aside>
              </div>

              <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                <Card id="versions" className="rounded-2xl border shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Prompt version</CardTitle>
                    <CardDescription className="text-sm">Track prompt drafts before publishing.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-3">
                    <MetricCard title="Current version" value="V1 Draft" />
                    <MetricCard title="Updates today" value="0 / 25" />
                  </CardContent>
                </Card>

                <Card id="product-images" className="rounded-2xl border shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Product images</CardTitle>
                    <CardDescription className="text-sm">Upload menu photos that help shape product answers.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between rounded-xl border bg-muted/40 px-4 py-3 text-sm">
                      <span>Product images uploaded</span>
                      <span className="font-semibold">{uploadedImages}</span>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple={true}
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full rounded-xl"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="mr-2 size-4" />
                      Add product images
                    </Button>
                  </CardContent>
                </Card>

                <Card id="qa-setup" className="rounded-2xl border shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Q&amp;A setup</CardTitle>
                    <CardDescription className="text-sm">
                      Add common customer questions and the answers you want the bot to follow.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between rounded-xl border bg-muted/40 px-4 py-3 text-sm">
                      <span>Q&amp;A answers completed</span>
                      <span className="font-semibold">{completedQaCount} / {qaItems.length}</span>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full rounded-xl"
                      onClick={() => setQaOpen((current) => !current)}
                    >
                      <MessageCircle className="mr-2 size-4" />
                      {qaOpen ? 'Hide Q&A setup' : 'Start Q&A setup'}
                    </Button>
                    {qaOpen ? (
                      <div className="space-y-3 rounded-xl border bg-zinc-50/70 p-3">
                        {qaItems.map((item, index) => (
                          <div key={item.question} className="space-y-2 rounded-xl border bg-white p-3">
                            <p className="text-sm font-medium text-foreground">{item.question}</p>
                            <Textarea
                              className="min-h-[88px] rounded-xl text-sm"
                              value={item.answer}
                              onChange={(event) => handleQaAnswerChange(index, event.target.value)}
                            />
                          </div>
                        ))}
                        <Button type="button" variant="outline" className="w-full rounded-xl">
                          Save Q&amp;A
                        </Button>
                      </div>
                    ) : null}
                  </CardContent>
                </Card>

                <Card className="rounded-2xl border shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Feedback</CardTitle>
                    <CardDescription className="text-sm">
                      Improve the next reply version before publishing.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Textarea
                      className="min-h-[132px] rounded-xl text-sm"
                      placeholder="Example: The reply is too robotic. Make it shorter and more friendly."
                    />
                    <Button
                      type="button"
                      className="w-full rounded-xl bg-zinc-950 text-white hover:bg-zinc-800"
                      style={{ backgroundColor: '#09090b', color: '#ffffff' }}
                    >
                      Improve Prompt
                    </Button>
                  </CardContent>
                </Card>

                <Card id="publish" className="rounded-2xl border shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Publish</CardTitle>
                    <CardDescription className="text-sm">
                      When the chatbot is ready, publish it so customers can try it through WhatsApp or Capsule.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button type="button" asChild={true} className="w-full rounded-xl bg-zinc-950 text-white hover:bg-zinc-800">
                      <a href={whatsappLink} target="_blank" rel="noreferrer">
                        Publish to WhatsApp
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </section>
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
