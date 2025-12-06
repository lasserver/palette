<template>
  <div class="container">
    <h1>LaSserver Palette</h1>
    <p>
        LaSserver Palette is component library made for LaSserver.net services.
    </p>
    
    <section id="installation">
        <h2>Installation</h2>
        
        <p>
            Can install from npm with this command:
        </p>
        
        <CodeBlock>
          <CodeBlockHeader>
            <span>bash</span>
          </CodeBlockHeader>
          <CodeBlockContent lang="bash">
              npm install @lasserver/palette
          </CodeBlockContent>
        </CodeBlock>
    </section>
    
    <section id="buttons">
      <h2>Buttons</h2>

      <h3>Primary</h3>
      <div class="component-group">
        <Button variant="primary" size="sm">Primary Small</Button>
        <Button variant="primary" size="md">Primary Medium</Button>
        <Button variant="primary" size="lg">Primary Large</Button>
      </div>

      <h3>Secondary</h3>
      <div class="component-group">
        <Button variant="secondary" size="sm">Secondary Small</Button>
        <Button variant="secondary" size="md">Secondary Medium</Button>
        <Button variant="secondary" size="lg">Secondary Large</Button>
      </div>

      <h3>Ghost</h3>
      <div class="component-group">
        <Button variant="ghost" size="sm">Ghost Small</Button>
        <Button variant="ghost" size="md">Ghost Medium</Button>
        <Button variant="ghost" size="lg">Ghost Large</Button>
      </div>
      
      <h3>Disabled</h3>
      <div class="component-group">
        <Button variant="primary" disabled>Primary Disabled</Button>
        <Button variant="secondary" disabled>Secondary Disabled</Button>
        <Button variant="ghost" disabled>Ghost Disabled</Button>
      </div>
    </section>

    <section id="tabs">
      <h2>Tabs</h2>
      <div class="component-group">
        <div style="width: 100%">
          <Tabs v-model="activeTab">
            <TabList>
              <Tab name="profile">Profile</Tab>
              <Tab name="account">Account</Tab>
              <Tab name="settings">Settings</Tab>
            </TabList>
            <TabPanels>
              <TabPanel name="profile">
                <p style="padding: var(--space-2)">
                  <strong>Profile Tab:</strong> Here you can see your profile information.
                </p>
              </TabPanel>
              <TabPanel name="account">
                <p style="padding: var(--space-2)">
                  <strong>Account Tab:</strong> Manage your account details here.
                </p>
              </TabPanel>
              <TabPanel name="settings">
                <p style="padding: var(--space-2)">
                  <strong>Settings Tab:</strong> Adjust your application settings.
                </p>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </div>
      </div>
    </section>

    <section id="stepper">
      <h2>Stepper</h2>
      <div class="component-group" style="flex-direction: column; align-items: stretch;">
        <Stepper v-model="currentStep">
          <Step v-for="(step, index) in steps" :key="index" :index="index">
            <StepIndicator />
            <StepContent>
              <strong>{{ step.title }}</strong>
              <small style="display: block; color: var(--color-neutral-600)">{{ step.description }}</small>
            </StepContent>
            <StepSeparator v-if="index < steps.length - 1" />
          </Step>
        </Stepper>
        <div class="controls">
          <Button @click="currentStep--" :disabled="currentStep === 0" variant="secondary">Prev</Button>
          <Button @click="currentStep++" :disabled="currentStep >= steps.length - 1">Next</Button>
        </div>
      </div>
    </section>

    <section id="form-components">
      <h2>Form Components</h2>
      <div class="component-group" style="flex-direction: column; align-items: flex-start;">
        <FormControl>
          <FormLabel for="username">ユーザー名</FormLabel>
          <Input id="username" v-model="username" placeholder="ユーザー名を入力" />
        </FormControl>

        <FormControl>
          <FormLabel for="email">メールアドレス</FormLabel>
          <Input id="email" v-model="email" type="email" placeholder="メールアドレスを入力" />
        </FormControl>

        <FormControl>
          <FormLabel for="fruit">好きな果物</FormLabel>
          <Select id="fruit" v-model="selectedFruit">
            <option value="">選択してください</option>
            <option value="apple">りんご</option>
            <option value="banana">バナナ</option>
            <option value="orange">オレンジ</option>
          </Select>
        </FormControl>

        <p>ユーザー名: {{ username }}</p>
        <p>メールアドレス: {{ email }}</p>
        <p>好きな果物: {{ selectedFruit }}</p>
      </div>
    </section>

    <section id="list-components">
      <h2>List Components</h2>
      <div class="component-group" style="flex-direction: column; align-items: flex-start;">
        <List style="width: 100%;">
          <ListItem>
            <ListItemIcon>
              <User />
            </ListItemIcon>
            <ListItemText>
              <div>ユーザー名 1</div>
              <small>オンライン</small>
            </ListItemText>
            <ListItemMeta>10:30 AM</ListItemMeta>
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <User />
            </ListItemIcon>
            <ListItemText>
              <div>ユーザー名 2</div>
              <small>オフライン</small>
            </ListItemText>
            <ListItemMeta>昨日</ListItemMeta>
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <MessageSquare />
            </ListItemIcon>
            <ListItemText>
              <div>新しいメッセージ</div>
              <small>こんにちは！</small>
            </ListItemText>
            <ListItemMeta>11:00 AM</ListItemMeta>
          </ListItem>
        </List>
      </div>
    </section>

    <section id="table-components">
      <h2>Table Components</h2>
      <div class="component-group" style="flex-direction: column; align-items: flex-start;">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader>名前</TableHeader>
              <TableHeader>年齢</TableHeader>
              <TableHeader>都市</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>Alice</TableCell>
              <TableCell>30</TableCell>
              <TableCell>New York</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Bob</TableCell>
              <TableCell>24</TableCell>
              <TableCell>London</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Charlie</TableCell>
              <TableCell>35</TableCell>
              <TableCell>Paris</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Button from './components/Button.vue';
import { Tabs, TabList, Tab, TabPanels, TabPanel } from './components/tabs';
import { Stepper, Step, StepIndicator, StepContent, StepSeparator } from './components/stepper';
import { FormControl, FormLabel, Input, Select } from './components/form';
import { List, ListItem, ListItemIcon, ListItemMeta, ListItemText } from './components/list';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './components/table';
import { CodeBlock, CodeBlockContent, CodeBlockHeader } from './components/code-block';

const activeTab = ref('profile');

const currentStep = ref(0);
const steps = [
  { title: 'Create Account', description: 'Sign up for a new account.' },
  { title: 'Verify Email', description: 'Check your inbox for a verification link.' },
  { title: 'Complete Profile', description: 'Fill in your personal details.' },
];

const username = ref('');
const email = ref('');
const selectedFruit = ref('');
</script>

<style scoped>
.container {
  max-width: 960px;
  margin: 0 auto;
  padding: var(--space-4);
}

h1 {
  border-bottom: 1px solid var(--color-neutral-300);
  padding-bottom: var(--space-2);
  margin-bottom: var(--space-3);
}

h1, h2, h3 {
  color: var(--color-text);
}

h2 {
    margin-top: var(--space-5);
}

h3 {
    margin-top: var(--space-3);
    color: var(--color-neutral-700);
}

section {
  margin-bottom: var(--space-5);
}

.component-group {
  display: flex;
  gap: var(--space-2);
  align-items: center;
  flex-wrap: wrap;
  padding: var(--space-2);
  background-color: var(--color-neutral-100);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-neutral-200);
}

.controls {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-2);
  margin-top: var(--space-3);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-neutral-200);
}
</style>
