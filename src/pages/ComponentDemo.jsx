import React, { useState } from 'react';
import styled from 'styled-components';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import Switch from '../components/Switch';
import { useTheme } from '../styles/ThemeProvider';

// Icons (simple SVG components for demo)
const SunIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
    <path d="M12 2V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M12 20V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M4 12L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M22 12L20 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M19.7778 4.22217L17.5558 6.4442" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M6.44422 17.5557L4.22211 19.7779" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M19.7778 19.7778L17.5558 17.5558" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M6.44423 6.44424L4.22211 4.22212" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const MoonIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.0672 11.8568C20.1503 11.9647 19.2101 12.0175 18.2543 12.0175C11.4484 12.0175 5.932 6.50107 5.932 -0.304688C5.932 -0.941838 5.96244 -1.56756 6.02313 -2.17923C4.04677 -0.268159 2.83789 2.45966 2.83789 5.48773C2.83789 11.5095 7.71799 16.3896 13.7397 16.3896C16.7685 16.3896 19.4963 15.1797 21.4069 13.2031C21.3069 12.7597 21.1913 12.3033 21.0672 11.8568Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.5 15.5L19 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

// Styled components for the demo page
const Page = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding: ${({ theme }) => theme.spacing.xl};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text.primary};
  transition: ${({ theme }) => theme.transitions.default};
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeights.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin: 0;
`;

const Section = styled.section`
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.typography.fontFamily};
  font-weight: ${({ theme }) => theme.typography.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ComponentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const ButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const DemoContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};
`;

const ComponentDemo = () => {
  const { themeMode, toggleTheme } = useTheme();
  const [inputValue, setInputValue] = useState('');
  const [switchValue, setSwitchValue] = useState(true);

  return (
    <Page>
      <Header>
        <Title>Component Library Demo</Title>
        <Button
          variant="ghost"
          leftIcon={themeMode === 'light' ? <MoonIcon /> : <SunIcon />}
          onClick={toggleTheme}
        >
          Toggle {themeMode === 'light' ? 'Dark' : 'Light'} Mode
        </Button>
      </Header>

      <Section>
        <SectionTitle>Buttons</SectionTitle>
        <ComponentGrid>
          <Card>
            <Card.Header divider>
              <h3>Button Variants</h3>
            </Card.Header>
            <Card.Body>
              <ButtonContainer>
                <Button>Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="ghost">Ghost Button</Button>
                <Button variant="success">Success Button</Button>
                <Button variant="error">Error Button</Button>
              </ButtonContainer>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header divider>
              <h3>Button Sizes</h3>
            </Card.Header>
            <Card.Body>
              <ButtonContainer>
                <Button size="small">Small Button</Button>
                <Button size="medium">Medium Button</Button>
                <Button size="large">Large Button</Button>
              </ButtonContainer>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header divider>
              <h3>Button States</h3>
            </Card.Header>
            <Card.Body>
              <ButtonContainer>
                <Button>Normal Button</Button>
                <Button disabled>Disabled Button</Button>
                <Button fullWidth>Full Width Button</Button>
              </ButtonContainer>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header divider>
              <h3>Buttons with Icons</h3>
            </Card.Header>
            <Card.Body>
              <ButtonContainer>
                <Button leftIcon={<SearchIcon />}>Left Icon</Button>
                <Button rightIcon={<SearchIcon />}>Right Icon</Button>
                <Button leftIcon={<SearchIcon />} rightIcon={<SearchIcon />}>
                  Both Icons
                </Button>
              </ButtonContainer>
            </Card.Body>
          </Card>
        </ComponentGrid>
      </Section>

      <Section>
        <SectionTitle>Inputs</SectionTitle>
        <ComponentGrid>
          <Card>
            <Card.Header divider>
              <h3>Input Variants</h3>
            </Card.Header>
            <Card.Body>
              <Input
                label="Default Input"
                placeholder="Type something..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <Input
                label="Success Input"
                status="success"
                helperText="This is a success message"
                defaultValue="Correct value"
              />
              <Input
                label="Error Input"
                status="error"
                helperText="This field is required"
                defaultValue=""
              />
            </Card.Body>
          </Card>

          <Card>
            <Card.Header divider>
              <h3>Input Sizes</h3>
            </Card.Header>
            <Card.Body>
              <Input
                label="Small Input"
                size="small"
                placeholder="Small size input..."
              />
              <Input
                label="Medium Input"
                size="medium"
                placeholder="Medium size input..."
              />
              <Input
                label="Large Input"
                size="large"
                placeholder="Large size input..."
              />
            </Card.Body>
          </Card>

          <Card>
            <Card.Header divider>
              <h3>Input with Icons</h3>
            </Card.Header>
            <Card.Body>
              <Input
                label="Input with Left Icon"
                placeholder="Search..."
                leftIcon={<SearchIcon />}
              />
              <Input
                label="Input with Right Icon"
                placeholder="Search..."
                rightIcon={<SearchIcon />}
              />
              <Input
                label="Input with Both Icons"
                placeholder="Search..."
                leftIcon={<SearchIcon />}
                rightIcon={<SearchIcon />}
              />
            </Card.Body>
          </Card>

          <Card>
            <Card.Header divider>
              <h3>Input States</h3>
            </Card.Header>
            <Card.Body>
              <Input
                label="Required Input"
                placeholder="This field is required"
                required
              />
              <Input
                label="Disabled Input"
                placeholder="You cannot edit this"
                disabled
                defaultValue="Disabled value"
              />
              <Input
                label="Input with Helper Text"
                placeholder="Type here..."
                helperText="This is some additional information"
              />
            </Card.Body>
          </Card>
        </ComponentGrid>
      </Section>

      <Section>
        <SectionTitle>Cards</SectionTitle>
        <ComponentGrid>
          <Card variant="elevated">
            <Card.Header divider>
              <h3>Elevated Card</h3>
            </Card.Header>
            <Card.Body>
              <p>This is a card with elevation (shadow).</p>
            </Card.Body>
            <Card.Footer divider>
              <Button variant="ghost" size="small">
                Cancel
              </Button>
              <Button size="small">Submit</Button>
            </Card.Footer>
          </Card>

          <Card variant="outlined">
            <Card.Header divider>
              <h3>Outlined Card</h3>
            </Card.Header>
            <Card.Body>
              <p>This is a card with an outline border.</p>
            </Card.Body>
            <Card.Footer divider>
              <Button variant="ghost" size="small">
                Cancel
              </Button>
              <Button size="small">Submit</Button>
            </Card.Footer>
          </Card>

          <Card variant="filled">
            <Card.Header divider>
              <h3>Filled Card</h3>
            </Card.Header>
            <Card.Body>
              <p>This is a card with a filled background.</p>
            </Card.Body>
            <Card.Footer divider>
              <Button variant="ghost" size="small">
                Cancel
              </Button>
              <Button size="small">Submit</Button>
            </Card.Footer>
          </Card>

          <Card interactive>
            <Card.Header divider>
              <h3>Interactive Card</h3>
            </Card.Header>
            <Card.Body>
              <p>Hover over this card to see the interaction effect.</p>
            </Card.Body>
            <Card.Footer divider>
              <Button variant="ghost" size="small">
                Cancel
              </Button>
              <Button size="small">Submit</Button>
            </Card.Footer>
          </Card>
        </ComponentGrid>
      </Section>

      <Section>
        <SectionTitle>Switches</SectionTitle>
        <DemoContainer>
          <Card>
            <Card.Header divider>
              <h3>Switch Sizes</h3>
            </Card.Header>
            <Card.Body>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <Switch size="small" label="Small Switch" />
                <Switch size="medium" label="Medium Switch" />
                <Switch size="large" label="Large Switch" />
              </div>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header divider>
              <h3>Switch Colors</h3>
            </Card.Header>
            <Card.Body>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <Switch color="primary" defaultChecked label="Primary Color" />
                <Switch color="secondary" defaultChecked label="Secondary Color" />
                <Switch color="success" defaultChecked label="Success Color" />
                <Switch color="error" defaultChecked label="Error Color" />
                <Switch color="warning" defaultChecked label="Warning Color" />
                <Switch color="info" defaultChecked label="Info Color" />
              </div>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header divider>
              <h3>Switch States</h3>
            </Card.Header>
            <Card.Body>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <Switch 
                  label="Controlled Switch" 
                  checked={switchValue}
                  onChange={(e) => setSwitchValue(e.target.checked)}
                />
                <p>Current value: {switchValue ? 'ON' : 'OFF'}</p>
                <Switch label="Disabled Switch (Off)" disabled />
                <Switch label="Disabled Switch (On)" disabled defaultChecked />
              </div>
            </Card.Body>
          </Card>
        </DemoContainer>
      </Section>
    </Page>
  );
};

export default ComponentDemo;