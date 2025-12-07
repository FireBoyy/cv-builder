#!/bin/bash
# Professional CV Builder - Setup Script
# This script automates the installation process

echo "============================================"
echo "  Professional CV Builder - Setup Script  "
echo "============================================"
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Check if Node.js is installed
echo -e "${YELLOW}Checking Node.js installation...${NC}"
if command -v node &> /dev/null
then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js is installed: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js is not installed!${NC}"
    echo -e "${RED}Please install Node.js from https://nodejs.org/${NC}"
    exit 1
fi

# Check if npm is installed
echo -e "${YELLOW}Checking npm installation...${NC}"
if command -v npm &> /dev/null
then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓ npm is installed: v$NPM_VERSION${NC}"
else
    echo -e "${RED}✗ npm is not installed!${NC}"
    exit 1
fi

echo ""
echo "============================================"
echo "  Installing Dependencies...              "
echo "============================================"
echo ""

# Install dependencies
echo -e "${YELLOW}Running: npm install${NC}"
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}✓ Dependencies installed successfully!${NC}"
else
    echo ""
    echo -e "${RED}✗ Failed to install dependencies!${NC}"
    exit 1
fi

echo ""
echo "============================================"
echo "  Setup Complete!                         "
echo "============================================"
echo ""
echo -e "${GREEN}🎉 Your CV Builder is ready to use!${NC}"
echo ""
echo -e "${YELLOW}To start the development server, run:${NC}"
echo -e "  ${NC}npm run dev${NC}"
echo ""
echo -e "${YELLOW}Then open your browser to:${NC}"
echo -e "  ${NC}http://localhost:3000${NC}"
echo ""
echo -e "${YELLOW}For more information, check:${NC}"
echo -e "  ${NC}- README.md for full documentation${NC}"
echo -e "  ${NC}- QUICKSTART.md for quick tutorial${NC}"
echo ""
echo -e "${CYAN}Happy CV building! ✨${NC}"
echo ""
